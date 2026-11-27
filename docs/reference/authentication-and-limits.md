---
sidebar_position: 1
description: Base URL, public access without authentication, leaky-bucket rate limits of 15 req/s, and HTTP status codes for the UK Police Data API.
---
# Authentication and rate limits
The UK Police Data API is an open public JSON web service. It no longer requires authentication, API keys, or registration.

This page covers the base URL, request methods, leaky-bucket call limits, and HTTP response status codes across all 21 endpoints.

## Base URL
All API requests use the following HTTPS base URL:

```text noenv
https://data.police.uk/api
```

Append the endpoint path to the base URL, for example `https://data.police.uk/api/forces` or `https://data.police.uk/api/crimes-street/all-crime`.

## Public access
You don't need to send an `Authorization` header, HTTP Basic Auth credentials, or an API key query parameter. Every endpoint is publicly accessible over HTTPS.

## HTTP methods and payload encoding
All endpoints support HTTP `GET` and return UTF-8 `application/json` responses.

Spatial endpoints—[`/api/crimes-street/{category}`](/docs/reference/crimes/street-level-crimes), [`/api/outcomes-at-location`](/docs/reference/crimes/street-level-outcomes), and [`/api/stops-street`](/docs/reference/stop-and-search/stops-by-area)—also accept HTTP `POST` requests encoded as `application/x-www-form-urlencoded`.

The following table lists when to use `GET` versus `POST`:

| HTTP method | Headers | When to use it |
| :--- | :--- | :--- |
| `GET` | `Accept: application/json` | All standard lookups, 1-mile radius queries with `lat` and `lng`, and short `poly` queries under 4,094 total URI characters |
| `POST` | `Content-Type: application/x-www-form-urlencoded` | Complex custom polygon `poly` queries whose URL would approach or exceed the 4,094-character `GET` limit |

## Rate limits
The API enforces call limits using a **leaky-bucket** controller so that clients can make infrequent bursts of requests while continuing to make an unlimited total number of calls over time.

The following table specifies the active rate limit parameters:

| Parameter | Value | Description |
| :--- | :--- | :--- |
| Sustained rate | **15 requests / second** | Maximum average request rate over time |
| Burst capacity | **30 requests** | Maximum number of requests allowed in a single 1-second burst |
| Throttled status | `HTTP 429 Too Many Requests` | Returned whenever the leaky bucket overflows |

For retry helpers and concurrency throttling examples, see [Handle rate limits](/docs/guides/handle-rate-limits).

## HTTP response codes
The following table lists the HTTP status codes returned by the API:

| Status code | Description |
| :--- | :--- |
| `200 OK` | The request succeeded and the response body contains the JSON payload |
| `400 Bad Request` | Missing or invalid query parameters, or a `GET` URI exceeding 4,094 characters |
| `404 Not Found` | The requested force ID, neighbourhood ID, crime category, or 64-character `persistent_id` doesn't exist |
| `429 Too Many Requests` | You exceeded the 15 requests/second sustained limit or 30-request burst limit |
| `500 Internal Server Error` | Upstream server error |
| `503 Service Unavailable` | The requested custom polygon `poly` contains more than 10,000 crimes or outcomes |
