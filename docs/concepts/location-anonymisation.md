---
sidebar_position: 1
description: How data.police.uk anonymises street-level crime and stop and search coordinates using map snap points and LSOAs.
---
# Location anonymisation and snap points
To protect victim and witness privacy, the latitude, longitude, and street names returned by the UK Police Data API are **approximations** of where incidents occurred, and not exact building addresses or raw Global Positioning System coordinates.

Understanding how location anonymisation works helps you render accurate map UI descriptions and avoid misleading users.

## Master list of anonymous map snap points
When police forces submit monthly crime, outcome, and stop and search records, the Single Online Home National Digital Team snaps each incident's raw coordinates to the nearest point on a master list of **over 750,000 anonymous map points** across England, Wales, and Northern Ireland:

- **Eight-dwelling minimum**: each residential snap point represents a catchment area containing at least eight postal addresses, or marks the centre point of a street, public park, transport hub, shopping centre, or commercial area.
- **No direct address mapping**: an incident snapped to a point over a house or shop on a map didn't necessarily occur at that building.
- **"On or near" naming**: every `location.street.name` value begins with `"On or near ..."`, such as `"On or near Campbell Street"` or `"On or near Supermarket"`. Always preserve the `"On or near"` prefix in your UI.

## What `location.street.id` represents
Every geocoded crime, outcome, and stop and search object contains a `location` block:

```json noenv
{
  "latitude": "52.632805",
  "longitude": "-1.124819",
  "street": {
    "id": 1738842,
    "name": "On or near Campbell Street"
  }
}
```

- `location.street.id`, such as `1738842`, is the unique integer identifier for that snap point.
- Multiple crimes in the same month—or across different months—that occurred near the same street segment share the exact same `location.street.id`, `latitude`, and `longitude`.
- When rendering markers on an interactive map with Leaflet or Mapbox, use marker clustering or spiderfying at high zoom levels because multiple incidents at the same snap point have identical coordinates.

## Radius queries versus exact snap-point queries
The API provides two ways to query incidents by coordinates. The following table compares them:

| Endpoint | How it uses `lat` and `lng` |
| :--- | :--- |
| [`/api/crimes-street/{category}`](/docs/reference/crimes/street-level-crimes), [`/api/outcomes-at-location`](/docs/reference/crimes/street-level-outcomes), [`/api/stops-street`](/docs/reference/stop-and-search/stops-by-area) | Returns all incidents snapped to **any map point within a 1-mile radius** of `lat` and `lng` |
| [`/api/crimes-at-location`](/docs/reference/crimes/crimes-at-location) | Finds the **single nearest pre-defined snap point** to `lat` and `lng`, or looks up `location_id` directly, and returns only the crimes mapped to that one snap point |

## Unmapped incidents
Some crimes and stop and searches can't be geocoded to a snap point—for example, when coordinates are missing from a force's records. The spatial endpoints `/api/crimes-street/*` and `/api/stops-street` omit those records, and you can retrieve them instead from:

- [`GET /api/crimes-no-location`](/docs/reference/crimes/crimes-no-location)
- [`GET /api/stops-no-location`](/docs/reference/stop-and-search/stops-no-location)
- [`GET /api/stops-force`](/docs/reference/stop-and-search/stops-by-force), which includes both geocoded and unmapped stops for a force
