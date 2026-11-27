---
sidebar_position: 1
description: What the UK Police Data API does, how the developer portal organizes its guides and references, and how to query public policing datasets.
---
# Introduction
The UK Police Data API at `https://data.police.uk/api` provides programmatic access to monthly street-level crime, police and court outcomes, neighbourhood policing boundaries, and stop and search datasets across England, Wales, and Northern Ireland.

This portal documents all 21 public endpoints, spatial query conventions, rate limits, and data quality caveats you need to build mapping, civic technology, and research applications.

## Who this portal is for
This documentation is for software developers, data engineers, and civic researchers integrating open policing datasets into web apps, geospatial dashboards, or data pipelines. To use it, you should know how to:

- Send HTTP `GET` and `POST` requests and parse JSON responses.
- Work with WGS84 decimal latitude and longitude coordinates.
- Handle HTTP `429 Too Many Requests` rate limiting with retry backoff.

## Portal layout
This portal organizes documentation into three top-level areas so you can move from your first API request to spatial polygon queries and endpoint lookups.

The following table describes each area of the portal:

| Area | What it covers | Start with |
| :--- | :--- | :--- |
| Get started | Portal overview, changelog and known force data issues, and a four-step quickstart tutorial from checking dataset months to locating a neighbourhood policing team | [Check dataset availability](/docs/get-started/check-data-availability) |
| Guides & concepts | Task guides for custom polygon `POST` queries, crime outcome tracking, stop and search analysis, and leaky-bucket rate limits, paired with domain concepts for location anonymisation, the 15 crime and 28 outcome categories, and force coverage | [Query custom polygons](/docs/guides/query-custom-polygons) and [Location anonymisation](/docs/concepts/location-anonymisation) |
| API reference | Endpoint specifications grouped into authentication and limits, datasets and availability, forces, crimes and outcomes, neighbourhoods, and stop and search | [Authentication and rate limits](/docs/reference/authentication-and-limits) |

## Core API capabilities
The following table summarizes what you can build with the UK Police Data API:

| Capability | Endpoints | Reference |
| :--- | :--- | :--- |
| Datasets and availability | Check which `YYYY-MM` months are available, when forces last updated crime data, and which crime category slugs apply to a given month | [Availability](/docs/reference/datasets/availability) |
| Police forces | List all 44 territorial forces, inspect force contact profiles and engagement channels, and retrieve senior officer biographies | [List of forces](/docs/reference/forces/list-forces) |
| Street-level crimes and outcomes | Query anonymised crimes and outcomes within a 1-mile radius, inside a custom polygon, at an exact snap-point `location_id`, or unmapped by force, and inspect full case histories by 64-character `persistent_id` | [Street-level crimes](/docs/reference/crimes/street-level-crimes) |
| Neighbourhood policing | Resolve coordinates to a responsible force and neighbourhood, fetch boundary polygons, and list local team members, community events, and policing priorities | [Locate a neighbourhood](/docs/reference/neighbourhoods/locate-neighbourhood) |
| Stop and search | Query individual stop and search records by area, snap-point location, unmapped force records, or full monthly force dataset | [Stop and searches by area](/docs/reference/stop-and-search/stops-by-area) |

## Spatial query modes
Spatial endpoints—[Street-level crimes](/docs/reference/crimes/street-level-crimes), [Street-level outcomes](/docs/reference/crimes/street-level-outcomes), and [Stop and searches by area](/docs/reference/stop-and-search/stops-by-area)—support two spatial query patterns. Use the **Point / Polygon** switch in the top navigation bar to toggle spatial endpoint banners and code samples across the site.

The following table compares the two spatial query modes:

| Query mode | HTTP method | Parameters | When to use it |
| :--- | :--- | :--- | :--- |
| Point for 1-mile radius | `GET` | `lat`, `lng`, and optional `date` | Searching within a 1-mile radius of a single coordinate pair |
| Custom polygon | `POST` or `GET` | `poly` as `lat,lng:lat,lng:...` and optional `date` | Querying inside a custom boundary or neighbourhood polygon, especially when the URI exceeds 4,094 characters |

## Integration conventions
Keep these rules in mind as you build:

- **No authentication required**: all endpoints are public and require no API key or `Authorization` header. See [Authentication and rate limits](/docs/reference/authentication-and-limits).
- **15 requests per second rate limit**: a leaky-bucket controller allows an average of 15 requests per second with a burst of up to 30 requests. Exceeding the limit returns HTTP `429 Too Many Requests`. See [Handle rate limits](/docs/guides/handle-rate-limits).
- **10,000-record custom polygon cap**: if a custom `poly` query matches more than 10,000 crimes or outcomes, the API returns HTTP `503 Service Unavailable`. Split large polygons into smaller tiles.
- **Anonymised snap-point locations**: coordinates and street names such as `On or near Campbell Street` represent map snap points rather than exact incident addresses. See [Location anonymisation](/docs/concepts/location-anonymisation).
- **Open Government Licence**: the Single Online Home National Digital Team publishes the data returned by the API under the Open Government Licence v3.0.
