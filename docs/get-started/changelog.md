---
sidebar_position: 2
description: Release notes for the UK Police Data API developer portal and active upstream data quality issues reported on data.police.uk.
---
# Changelog and known issues
This page tracks updates to the UK Police Data API documentation portal alongside active upstream dataset limitations reported by territorial police forces and the Ministry of Justice.

## November 27, 2026
Launched the redesigned UK Police Data API documentation portal.

### New
- **Three-part portal layout**: organized navigation into **Get started** for the overview, known issues, and four-step quickstart, **Guides & concepts** for spatial polygon queries, rate limiting, and data anonymisation rules, and **API reference** for all 21 endpoints across 6 categories.
- **Interactive endpoint banners**: every reference page displays an `<EndpointBadge />` banner with HTTP method badges, full endpoint URL, public access indicator, rate limit summary, and active spatial query mode.
- **Spatial query mode switch**: the **Point / Polygon** switch in the navigation bar toggles spatial endpoint banners and code samples between 1-mile radius `GET` queries and custom polygon `POST` requests.
- **Runnable code samples**: added copy-pasteable curl and JavaScript `fetch` examples for all 21 API methods.
- **Consolidated enum and force tables**: extracted the 28 outcome category codes, 15 crime category slugs, and 45 police force identifiers into dedicated concept reference pages.

---

## Upstream dataset known issues
The Single Online Home National Digital Team and individual UK police forces report the following ongoing data completeness limitations on `data.police.uk`:

:::warning

When displaying crime, outcome, or stop and search counts to end users, surface the relevant caveats below so users don't misinterpret missing force uploads as zero crime.

:::

The following table summarizes active upstream dataset issues by jurisdiction or police force:

| Force or source | Affected dataset | Impact and status |
| :--- | :--- | :--- |
| Ministry of Justice, `MoJ` | Court outcomes | Court outcomes from June 2019 onward are unavailable while work continues with the MoJ to restore matching |
| Police Service of Northern Ireland, `northern-ireland` | Outcomes and Stop and search | PSNI provides monthly street-level crime data, but doesn't publish outcomes or stop and search records through the API |
| Scotland, `btp` only | Street-level crimes and outcomes | Police Scotland isn't part of `data.police.uk`. Only the British Transport Police with force ID `btp` reports incidents in Scotland, so crime totals for Scottish coordinates appear much lower than actual levels |
| Greater Manchester Police, `greater-manchester` | Crimes, outcomes, and stop and search | No crime, outcome, or stop and search data is available via the API while GMP transitions to a new IT system and data pipeline |
| Avon and Somerset Constabulary, `avon-and-somerset` | Crimes and outcomes | Due to an IT system change, latitude and longitude coordinates are missing from roughly 2,000 crimes per month since October 2015. Query [`GET /api/crimes-no-location`](/docs/reference/crimes/crimes-no-location) to include unmapped incidents |
| British Transport Police, `btp` | Anti-social behaviour, `anti-social-behaviour` | BTP hasn't provided ASB data from April 2016 onward |
| Devon & Cornwall Police, `devon-and-cornwall` | Outcomes | Following a record management system implementation in November 2022, outcomes data is incomplete |
| Gwent Police, `gwent` | Stop and search | The force paused stop and search uploads while resolving data extraction issues |
| Humberside Police, `humberside` | Stop and search | The force paused stop and search uploads during a crime recording system migration |
| West Midlands Police, `west-midlands` | Stop and search | The force paused stop and search uploads pending a system upgrade |
| Wiltshire Police, `wiltshire` | Stop and search | Manual form processing causes a data lag of up to 6 weeks on stop and search records |
