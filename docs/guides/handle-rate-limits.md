---
sidebar_position: 4
description: Respect the 15 requests/second leaky-bucket rate limit, handle HTTP 429 responses, and decide when to use bulk CSV archives.
---
# Handle rate limits and bulk downloads
The UK Police Data API enforces a global call limit using a **leaky-bucket** algorithm. This guide explains how the rate limiter works, how to throttle concurrent requests and retry HTTP `429 Too Many Requests` responses, and when to use monthly CSV archives instead of the JSON API.

## How the leaky-bucket limit works
The rate limiter uses two parameters:

- **Sustained rate**: **15 requests per second** on average.
- **Burst capacity**: up to **30 requests** in a single second.

If your client exceeds an average of 15 requests per second or bursts past 30 requests, the API rejects additional calls with HTTP `429 Too Many Requests`. There is no daily or monthly quota once your request rate stays within the bucket limit.

## Throttle requests and retry HTTP 429 in JavaScript
When iterating over multiple forces, neighbourhoods, or months, pace your requests below 15 calls per second—such as 1 request every 75 ms—and retry `429` responses with exponential backoff:

```js showLineNumbers noenv
const BASE_URL = "https://data.police.uk/api";

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchPoliceApi(path, options = {}, maxRetries = 4) {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const response = await fetch(`${BASE_URL}${path}`, options);

    if (response.status === 429) {
      if (attempt === maxRetries) {
        throw new Error(`Rate limit exceeded after ${maxRetries} retries on ${path}`);
      }
      // Exponential backoff with jitter: 500ms, 1000ms, 2000ms, 4000ms
      const backoffMs = 500 * Math.pow(2, attempt) + Math.random() * 200;
      await sleep(backoffMs);
      continue;
    }

    if (!response.ok) {
      throw new Error(`HTTP error ${response.status} on ${path}`);
    }

    return response.json();
  }
}

// Example: fetch neighbourhood lists for multiple forces at ~12 req/s
async function fetchNeighbourhoodsForForces(forceIds) {
  const results = {};
  for (const forceId of forceIds) {
    results[forceId] = await fetchPoliceApi(`/${forceId}/neighbourhoods`);
    await sleep(80); // ~12.5 requests/second keeps the leaky bucket well below 15 req/s
  }
  return results;
}
```

## HTTP status codes summary
The following table describes the HTTP status codes returned by the UK Police Data API:

| Status code | Meaning | How to handle it |
| :--- | :--- | :--- |
| `200 OK` | Request succeeded | Parse the JSON array or object in the response body |
| `400 Bad Request` | Malformed parameters, or a `GET` request URI longer than 4,094 characters | Validate `lat`, `lng`, `poly`, and `date` in `YYYY-MM` format, and switch complex `poly` requests from `GET` to `POST` |
| `404 Not Found` | Unknown force ID, neighbourhood ID, category slug, or `persistent_id` | Verify IDs against `/api/forces`, `/api/{force}/neighbourhoods`, or `/api/crime-categories` |
| `429 Too Many Requests` | Leaky-bucket rate limit exceeded: 15 req/s average or 30 burst | Pause and retry with exponential backoff, and throttle request concurrency |
| `500 Internal Server Error` | Unexpected upstream server error | Retry with backoff |
| `503 Service Unavailable` | Custom polygon contains more than 10,000 crimes or outcomes | Split the custom `poly` boundary into smaller sub-polygons or filter by a specific crime category |

## When to use monthly CSV archives instead
If you need national multi-year historical data across all 44 forces, don't scrape the JSON API tile by tile. Instead, download the complete monthly CSV archives at:

- Current archive: `https://data.police.uk/data/archive/latest.zip`
- Specific month archive: `https://data.police.uk/data/archive/YYYY-MM.zip`, such as `https://data.police.uk/data/archive/2026-09.zip`
