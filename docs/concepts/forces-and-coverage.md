---
sidebar_position: 3
description: Complete directory of the 44 territorial police force IDs, British Transport Police (BTP) location types, and coverage rules for Scotland and Northern Ireland.
---
# Forces and jurisdiction coverage
The UK Police Data API aggregates records from **43 territorial police forces in England and Wales**, the **Police Service of Northern Ireland**, and the **British Transport Police**.

This page explains jurisdictional boundaries, how `location_type` distinguishes railway incidents from territorial force incidents, and lists all 45 force identifiers.

## Geographic coverage rules
Before allowing users to search by UK postcode or coordinate, account for three regional differences:

1. **England and Wales**: covered by 43 territorial police forces plus the British Transport Police with force ID `btp`.
2. **Northern Ireland**: covered by the Police Service of Northern Ireland with force ID `northern-ireland`. PSNI publishes monthly street-level crime data and neighbourhood boundaries, but **outcomes and stop and search data aren't available** for Northern Ireland.
3. **Scotland**: the Scottish national force doesn't publish data to `data.police.uk`. Only the British Transport Police with force ID `btp` provides incidents for railway stations and transport hubs in Scotland. If your app allows coordinate searches in Scotland, display a notice explaining that the API returns only railway transport incidents and crime counts appear much lower than actual levels.

## Territorial forces and transport policing
The British Transport Police patrols railways and light-rail networks across Great Britain. In the API:

- [`GET /api/forces`](/docs/reference/forces/list-forces) returns the **44 territorial forces** and intentionally excludes `btp`.
- [`GET /api/crimes-street-dates`](/docs/reference/datasets/availability) and [`GET /api/stops-force`](/docs/reference/stop-and-search/stops-by-force) **include** `btp` as a valid force identifier.
- On spatial crime endpoints such as [`/api/crimes-street/{category}`](/docs/reference/crimes/street-level-crimes), every crime includes a `location_type` field set to either `"Force"` for a territorial police force or `"BTP"` for a British Transport Police location inside that geographic boundary, along with an optional `location_subtype` such as `"STATION"` or `"ROAD"`.

## Directory of all 45 force identifiers
The following table lists every force identifier used in the UK Police Data API:

| Force `id` | Force `name` | Jurisdiction | Listed in `/api/forces` |
| :--- | :--- | :--- | :--- |
| `avon-and-somerset` | Avon and Somerset Constabulary | England | Yes |
| `bedfordshire` | Bedfordshire Police | England | Yes |
| `btp` | British Transport Police | Great Britain railways | No, use in `stops-force` and `crimes-no-location` |
| `cambridgeshire` | Cambridgeshire Constabulary | England | Yes |
| `cheshire` | Cheshire Constabulary | England | Yes |
| `city-of-london` | City of London Police | England | Yes |
| `cleveland` | Cleveland Police | England | Yes |
| `cumbria` | Cumbria Constabulary | England | Yes |
| `derbyshire` | Derbyshire Constabulary | England | Yes |
| `devon-and-cornwall` | Devon & Cornwall Police | England | Yes |
| `dorset` | Dorset Police | England | Yes |
| `durham` | Durham Constabulary | England | Yes |
| `dyfed-powys` | Dyfed-Powys Police | Wales | Yes |
| `essex` | Essex Police | England | Yes |
| `gloucestershire` | Gloucestershire Constabulary | England | Yes |
| `greater-manchester` | Greater Manchester Police | England | Yes |
| `gwent` | Gwent Police | Wales | Yes |
| `hampshire` | Hampshire Constabulary | England | Yes |
| `hertfordshire` | Hertfordshire Constabulary | England | Yes |
| `humberside` | Humberside Police | England | Yes |
| `kent` | Kent Police | England | Yes |
| `lancashire` | Lancashire Constabulary | England | Yes |
| `leicestershire` | Leicestershire Police | England | Yes |
| `lincolnshire` | Lincolnshire Police | England | Yes |
| `merseyside` | Merseyside Police | England | Yes |
| `metropolitan` | Metropolitan Police Service | England | Yes |
| `norfolk` | Norfolk Constabulary | England | Yes |
| `north-wales` | North Wales Police | Wales | Yes |
| `north-yorkshire` | North Yorkshire Police | England | Yes |
| `northamptonshire` | Northamptonshire Police | England | Yes |
| `northern-ireland` | Police Service of Northern Ireland | Northern Ireland | Yes |
| `northumbria` | Northumbria Police | England | Yes |
| `nottinghamshire` | Nottinghamshire Police | England | Yes |
| `south-wales` | South Wales Police | Wales | Yes |
| `south-yorkshire` | South Yorkshire Police | England | Yes |
| `staffordshire` | Staffordshire Police | England | Yes |
| `suffolk` | Suffolk Constabulary | England | Yes |
| `surrey` | Surrey Police | England | Yes |
| `sussex` | Sussex Police | England | Yes |
| `thames-valley` | Thames Valley Police | England | Yes |
| `warwickshire` | Warwickshire Police | England | Yes |
| `west-mercia` | West Mercia Police | England | Yes |
| `west-midlands` | West Midlands Police | England | Yes |
| `west-yorkshire` | West Yorkshire Police | England | Yes |
| `wiltshire` | Wiltshire Police | England | Yes |
