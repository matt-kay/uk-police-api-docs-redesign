# UK Police Data API documentation: portfolio case study

> [!NOTE]
> **Portfolio case study**: this project is an independent documentation engineering and developer experience redesign of the [UK Police Data API documentation (`data.police.uk/docs`)](https://data.police.uk/docs/). It uses [Docusaurus](https://docusaurus.io) and [Vale](https://vale.sh) to demonstrate information architecture, spatial workflow design, interactive developer tooling, and style guide automation.

The UK Police Data API (`https://data.police.uk/api`) provides public access to monthly street-level crime, police and court outcomes, neighbourhood policing boundaries, and stop and search datasets across 43 territorial police forces in England and Wales, the Police Service of Northern Ireland (PSNI), and the British Transport Police (BTP).

This redesign transforms the original static Django reference pages into a structured open-data developer portal with a three-pillar navigation architecture, a four-step onboarding quickstart, task-focused geospatial and rate-limiting guides, consolidated category and force reference tables, and an interactive **Point (`GET`) / Polygon (`POST`)** spatial query mode switcher.

---

## 1. Original documentation and measurable friction points

The original `data.police.uk/docs/` documentation presents several developer experience obstacles when discovering datasets, building spatial queries, or reconciling crime and outcome schemas.

### Original page

**Original `data.police.uk/docs/` introduction page and flat 24-link method index:**
![Original UK Police API documentation landing page](static/img/before.png)

### Key measurable friction points

1. **Zero runnable code samples across all 21 API methods and invalid JSON in responses**
   - **The friction**: every method page on `data.police.uk/docs/` shows only a bare URL string under *Example request*—with no `curl` or JavaScript `fetch` snippets, no `POST` request body examples for custom polygons, and no client-side retry examples for the 15 req/s rate limit. Furthermore, the original *List of neighbourhoods* (`/docs/method/neighbourhoods/`) response sample contains invalid JSON syntax (`"name": "City Centre` missing its closing quotation mark).
   - **Measurable impact**: **0 out of 21 endpoints** have copy-pasteable `curl` or JavaScript code samples, forcing developers to construct `application/x-www-form-urlencoded` polygon `POST` requests and rate-limit retry wrappers from scratch.
2. **Repeated 28-row outcome category tables across 4 separate endpoint pages**
   - **The friction**: the exact same 28-row table of outcome category codes and names (`awaiting-court-result` through `status-update-unavailable`) is duplicated inline inside the `category` cell of the response description table on four separate pages: *Street-level crimes*, *Street-level outcomes*, *Crimes at a location*, and *Outcomes for a specific crime*. Meanwhile, the 15 crime category slugs and 45 force IDs are never listed in a searchable reference table anywhere in the docs.
   - **Measurable impact**: over **45% of the table rows** on crime endpoint pages consist of repeated outcome enum definitions, while developers have no reference table explaining the schema difference between `outcome_status.category` (a display name string on crime endpoints) and `category` (a `{ code, name }` object on outcome endpoints).
3. **Flat 24-link navigation with no onboarding path or cross-endpoint workflow guides**
   - **The friction**: as shown in `before.png`, the original landing page renders a 4-bullet list followed by a flat 24-link navigation list (`#api_nav`). There is no quickstart tutorial explaining the required multi-step flow: checking available dataset months (`/api/crimes-street-dates`) before querying force stop and searches, resolving coordinates to a `{force}` and `{neighbourhood}` (`/api/locate-neighbourhood`) before calling neighbourhood endpoints, or linking street crimes to case histories via their 64-character `persistent_id`.
   - **Measurable impact**: a new developer must click through **6+ unlinked reference pages** to piece together a basic coordinate-to-neighbourhood or crime-to-outcome lookup.
4. **Scattered spatial guardrails, anonymisation rules, and upstream force data gaps**
   - **The friction**: critical operational constraints—the **10,000-crime custom polygon limit** (which triggers `HTTP 503`), the **4,094-character `GET` URI limit** (which triggers `HTTP 400` unless switched to `POST`), the **750,000+ anonymous map snap points** (explained on `/about/` rather than in `/docs/`), the exclusion of `btp` from `/api/forces`, the absence of Police Scotland data, and 11 active force data gaps on `/changelog/`—are scattered across four different sections of the website.
   - **Measurable impact**: high risk of `HTTP 400` and `HTTP 503` errors on neighbourhood boundary queries, or misleading UI maps that display missing force uploads (such as Greater Manchester Police or Scotland) as zero crime.

---

## 2. Information architecture: proposed sidebar navigation and user journey

To replace the flat 24-link list with a clear progression, the redesign organizes the portal into **three top-level navigation pillars** that group onboarding, task guides and domain concepts, and endpoint specifications.

### Proposed sidebar navigation

```text
UK Police Data API Portal
├── Get started
│   ├── Welcome
│   │   ├── Introduction
│   │   └── Changelog and known issues     (portal updates + 11 upstream force/MoJ data caveats)
│   └── Quickstart tutorial
│       ├── 1. Check dataset availability  (GET /api/crime-last-updated & /api/crimes-street-dates)
│       ├── 2. Explore police forces       (GET /api/forces, /api/forces/{id}, /api/forces/{id}/people)
│       ├── 3. Query street-level crimes   (GET /api/crimes-street/all-crime & /api/outcomes-for-crime/{id})
│       └── 4. Find a neighbourhood team   (GET /api/locate-neighbourhood & /api/{force}/{id}/*)
├── Guides & concepts
│   ├── Integration guides
│   │   ├── Query custom polygons          (lat,lng:lat,lng format, 4,094-char POST rule, 10,000-record 503 cap)
│   │   ├── Track crime outcomes           (outcome_status vs outcomes-at-location vs persistent_id history)
│   │   ├── Analyze stop and search data   (4 endpoints compared, availability pre-check, mixed outcome types)
│   │   └── Handle rate limits             (15 req/s sustained, 30 burst leaky bucket, exponential backoff + CSV archives)
│   └── Core concepts
│       ├── Location anonymisation         (750,000+ snap points, 8-dwelling rule, location.street.id clustering)
│       ├── Crime categories and outcomes  (all 15 crime category slugs + all 28 outcome codes grouped by stage)
│       └── Forces and jurisdiction coverage (all 45 force IDs including BTP, plus Scotland & PSNI coverage rules)
└── API reference
    ├── Authentication and rate limits
    ├── Datasets and availability
    │   ├── Availability                   (GET /api/crimes-street-dates)
    │   ├── Last updated                   (GET /api/crime-last-updated)
    │   └── Crime categories               (GET /api/crime-categories)
    ├── Forces
    │   ├── List of forces                 (GET /api/forces)
    │   ├── Specific force                 (GET /api/forces/{force_id})
    │   └── Senior officers                (GET /api/forces/{force_id}/people)
    ├── Crimes and outcomes
    │   ├── Street-level crimes            (GET | POST /api/crimes-street/{category})
    │   ├── Street-level outcomes          (GET | POST /api/outcomes-at-location)
    │   ├── Crimes at a location           (GET /api/crimes-at-location)
    │   ├── Crimes with no location        (GET /api/crimes-no-location)
    │   └── Outcomes for a specific crime  (GET /api/outcomes-for-crime/{persistent_id})
    ├── Neighbourhoods
    │   ├── List of neighbourhoods         (GET /api/{force_id}/neighbourhoods)
    │   ├── Specific neighbourhood         (GET /api/{force_id}/{neighbourhood_id})
    │   ├── Neighbourhood boundary         (GET /api/{force_id}/{neighbourhood_id}/boundary)
    │   ├── Neighbourhood team             (GET /api/{force_id}/{neighbourhood_id}/people)
    │   ├── Neighbourhood events           (GET /api/{force_id}/{neighbourhood_id}/events)
    │   ├── Neighbourhood priorities       (GET /api/{force_id}/{neighbourhood_id}/priorities)
    │   └── Locate a neighbourhood         (GET /api/locate-neighbourhood)
    └── Stop and search
        ├── Stop and searches by area      (GET | POST /api/stops-street)
        ├── Stop and searches by location  (GET /api/stops-at-location)
        ├── Stop and searches with no location (GET /api/stops-no-location)
        └── Stop and searches by force     (GET /api/stops-force)
```

### Developer user journey

The redesigned architecture guides developers through four stages from initial discovery to production data pipelines:

```mermaid
flowchart LR
    subgraph Stage1["1. Orient (Get started)"]
        A1["Preview live request on Homepage"] --> A2["Review Introduction & Known Issues"]
    end

    subgraph Stage2["2. Onboard (Quickstart tutorial)"]
        B1["Check available YYYY-MM months"] --> B2["Inspect forces & query street crimes"]
        B2 --> B3["Resolve lat/lng to neighbourhood team"]
    end

    subgraph Stage3["3. Build (Guides & concepts)"]
        C1["Switch Point (GET) / Polygon (POST)"] --> C2["Map 15 crime & 28 outcome codes"]
        C2 --> C3["Apply snap-point & jurisdiction rules"]
    end

    subgraph Stage4["4. Scale (API reference & Rate limits)"]
        D1["Verify schemas across 21 endpoints"] --> D2["Throttle to 15 req/s leaky bucket"]
        D2 --> D3["Handle 429 backoff & 503 polygon splits"]
    end

    Stage1 --> Stage2
    Stage2 --> Stage3
    Stage3 --> Stage4
```

1. **Orient in `Get started`**: a developer lands on the interactive workbench jumbotron homepage or [Introduction](docs/get-started/introduction.md), previews live curl requests and JSON payloads across three core workflows—Street-level crimes, Locate neighbourhood, and Stop and search—and checks [Changelog and known issues](docs/get-started/changelog.md) for active force data caveats.
2. **Onboard in `Quickstart tutorial`**: new developers follow a linear, 4-step path—[checking dataset availability](docs/get-started/check-data-availability.mdx), [exploring police forces](docs/get-started/explore-forces.mdx), [querying street-level crimes and case outcomes](docs/get-started/query-street-crimes.mdx), and [locating a neighbourhood team](docs/get-started/locate-neighbourhood-team.mdx).
3. **Build with `Guides & concepts`**: while building map visualizations or analytics tools, developers follow guides to [query custom polygons over POST](docs/guides/query-custom-polygons.mdx), [track crime outcomes by persistent ID](docs/guides/track-crime-outcomes.mdx), and [analyze stop and search data](docs/guides/analyze-stop-and-search.mdx), while referencing [Location anonymisation](docs/concepts/location-anonymisation.md), [Crime categories and outcomes](docs/concepts/crime-categories-and-outcomes.md), and [Forces and jurisdiction coverage](docs/concepts/forces-and-coverage.md).
4. **Look up and scale with `API reference`**: developers inspect parameter tables and runnable curl and JavaScript tabs across all 21 endpoints, toggle the navbar switch between **Point (GET)** and **Polygon (POST)** to switch spatial endpoint banners and code blocks automatically, and implement the leaky-bucket throttling pattern in [Handle rate limits](docs/guides/handle-rate-limits.md).

---

## 3. Redesigned documentation screenshots

**Redesigned landing page with centered geospatial-grid jumbotron, dual-pane interactive API workbench, and Point (GET) / Polygon (POST) switch:**
![Redesigned UK Police Data API landing page](static/img/after.png)

---

## Portal design and arrangement
- **Three-part navigation**: the top navigation bar groups content into **Get started** for the overview, known dataset issues, and quickstart tutorial, **Guides & concepts** for task guides and core domain concepts in one unified sidebar, and **API reference** for all 21 endpoints grouped into 6 logical categories.
- **Interactive API workbench jumbotron**: features a centered geospatial-grid hero with a dual-pane request/response workbench covering Street-level crimes, Locate neighbourhood, and Stop and search, a 4-step onboarding quickstart strip, a 21-endpoint directory, and operational guardrails cards.
- **Endpoint badge banners**: reference pages use a custom `<EndpointBadge />` component that shows the HTTP method badge, full `https://data.police.uk/api/...` URL, public no-auth chip, `15 req/s (burst 30)` rate limit pill, and active spatial query mode.
- **Point (GET) and Polygon (POST) switch**: a switch in the navigation bar (and inline inside the homepage workbench) toggles spatial endpoint banners and code samples between 1-mile radius `GET` queries (`?date=2024-01&lat=...&lng=...`) and custom polygon `POST` requests (`--data "date=2024-01&poly=..."`).
- **Consistent writing style**: content follows the [Google developer documentation style guide](https://developers.google.com/style), checked with [Vale](https://vale.sh).

## Content structure
The following table describes where each section of the portal lives:

| Navigation tab | Folder | Contents |
| :--- | :--- | :--- |
| Get started | `docs/get-started` | Introduction, Changelog and known issues, and the four-step Quickstart tutorial |
| Guides & concepts | `docs/guides` and `docs/concepts` | Task guides for custom polygons, outcome tracking, stop and search, and rate limits, plus concept pages for location anonymisation, the 15 crime and 28 outcome categories, and all 45 force IDs |
| API reference | `docs/reference` | Authentication and rate limits, Datasets and availability, Forces, Crimes and outcomes, Neighbourhoods, and Stop and search endpoint specifications |

## Requirements
- Node.js 20 or later
- [Vale](https://vale.sh/docs/install), to check writing style

## Run the site locally
1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm start
   ```

   The site opens at `http://localhost:3000`. Most changes reload automatically.

If you add or remove a file in `src/theme`, or move or rename pages, restart the server and clear the cache:

```bash
npm run clear && npm start
```

## Write and edit pages
Follow these conventions so new pages match the other pages on the site:

- **Endpoint banners**: on API reference pages, render `<EndpointBadge method="GET" path="/api/forces" />` (or add `spatial` and `method="GET | POST"` on spatial endpoints) under `## Endpoint`.
- **Tables**: introduce every table with a sentence that calls it the following table and ends with a colon. In request parameter tables, use a **Required** column with `Yes` or `No`.
- **Code samples**: give each request a curl example and a JavaScript example, in `<Tabs>`.
- **Code that mustn't change with the spatial mode switch**: add `noenv` to the code fence, for example ` ```js noenv `.
- **API field names**: write them exactly as the API expects or returns them, such as `persistent_id`, `location_subtype`, and hyphenated `issue-date` and `action-date`.
- **Links**: link to other pages with absolute paths, such as `/docs/reference/crimes/street-level-crimes`. The build fails on broken links.

## Check writing style
Run Vale on the docs before you open a pull request:

```bash
vale docs
```

The Vale configuration is in `.vale.ini`, and uses the Google style. To accept a correct term that Vale flags, such as a UK police force or place name, add it to `styles/config/vocabularies/PoliceUK/accept.txt`.

## Build
Build the static site:

```bash
npm run build
```

The build writes the site to the `build` folder, and fails if any page has a broken link. To preview the build, run `npm run serve`.

To check the TypeScript in `src`, run `npm run typecheck`.

## Project layout
The following table describes the main files and folders:

| Path | Contents |
| :--- | :--- |
| `docs/` | Documentation pages organized into `get-started`, `guides`, `concepts`, and `reference` |
| `src/pages/index.tsx` | Interactive API workbench jumbotron homepage, 4-step quickstart strip, 21-endpoint directory, and operational guardrails |
| `src/components/EndpointBadge/` | HTTP method badge, public access chip, rate limit pill, and mode-aware endpoint banner |
| `src/components/EnvToggle/` | Point (`GET`) and Polygon (`POST`) spatial query mode switch in the navigation bar |
| `src/components/EnvUrl/` | Inline endpoint URL component that follows the switch |
| `src/theme/` | Docusaurus overrides for code blocks, the navigation bar, and MDX components |
| `src/utils/policeEnv.ts` | Stores the selected query mode and swaps 1-mile radius `GET` samples for custom polygon `POST` samples |
| `src/css/custom.css` | Site theme variables and rounded card-style table styles |
| `static/img/` | UK Police Data API Sillitoe-check shield icon, social card image, and before/after case study screenshots |
| `styles/` | Vale styles and vocabulary |
| `docusaurus.config.ts` | Site configuration, navigation bar, and footer |
| `sidebars.ts` | Explicit sidebar layout for each navigation tab |

