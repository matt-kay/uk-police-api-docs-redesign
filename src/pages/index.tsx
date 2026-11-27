import React, {type ReactNode, useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {setPoliceQueryMode, usePoliceQueryMode} from '@site/src/utils/policeEnv';

import styles from './index.module.css';

type HeroScenarioKey = 'crimes' | 'locate' | 'stops';

type QuickstartStep = {
  step: string;
  title: string;
  description: string;
  endpoint: string;
  to: string;
};

type EndpointGroup = {
  domain: string;
  count: string;
  summary: string;
  to: string;
  items: {
    method: 'GET' | 'GET | POST';
    path: string;
    label: string;
    to: string;
  }[];
};

type GuardrailItem = {
  code: string;
  title: string;
  detail: string;
  to: string;
  linkLabel: string;
};

const QUICKSTART_STEPS: QuickstartStep[] = [
  {
    step: '01',
    title: 'Check dataset availability',
    description:
      'Inspect the newest published YYYY-MM release month and verify which forces submitted stop and search records.',
    endpoint: 'GET /api/crimes-street-dates',
    to: '/docs/get-started/check-data-availability',
  },
  {
    step: '02',
    title: 'Explore police forces',
    description:
      'Retrieve all 44 territorial force IDs, force contact profiles, and senior officer biographies.',
    endpoint: 'GET /api/forces',
    to: '/docs/get-started/explore-forces',
  },
  {
    step: '03',
    title: 'Query street-level crimes',
    description:
      'Fetch monthly crimes within a 1-mile radius or custom polygon and inspect case histories by 64-char persistent_id.',
    endpoint: 'GET | POST /api/crimes-street/{category}',
    to: '/docs/get-started/query-street-crimes',
  },
  {
    step: '04',
    title: 'Locate a neighbourhood team',
    description:
      'Resolve any coordinate pair to its responsible force and neighbourhood ID, boundary polygon, officers, and priorities.',
    endpoint: 'GET /api/locate-neighbourhood',
    to: '/docs/get-started/locate-neighbourhood-team',
  },
];

const ENDPOINT_GROUPS: EndpointGroup[] = [
  {
    domain: 'Datasets & Availability',
    count: '3 endpoints',
    summary: 'Monthly release dates, stop and search force coverage, and active crime category URL slugs.',
    to: '/docs/reference/datasets/availability',
    items: [
      {
        method: 'GET',
        path: '/api/crimes-street-dates',
        label: 'Available dataset months & stop-and-search force coverage',
        to: '/docs/reference/datasets/availability',
      },
      {
        method: 'GET',
        path: '/api/crime-last-updated',
        label: 'ISO date of the most recent monthly crime dataset update',
        to: '/docs/reference/datasets/crime-last-updated',
      },
      {
        method: 'GET',
        path: '/api/crime-categories',
        label: 'Valid crime category URL slugs for a given YYYY-MM month',
        to: '/docs/reference/datasets/crime-categories',
      },
    ],
  },
  {
    domain: 'Police Forces',
    count: '3 endpoints',
    summary: 'Directory of 44 territorial forces, digital engagement channels, and senior leadership.',
    to: '/docs/reference/forces/list-forces',
    items: [
      {
        method: 'GET',
        path: '/api/forces',
        label: 'List all 44 territorial police force identifiers and names',
        to: '/docs/reference/forces/list-forces',
      },
      {
        method: 'GET',
        path: '/api/forces/{force_id}',
        label: 'Force overview, website, 101 telephone, and social channels',
        to: '/docs/reference/forces/specific-force',
      },
      {
        method: 'GET',
        path: '/api/forces/{force_id}/people',
        label: 'Senior police officers, ranks, biographies, and contacts',
        to: '/docs/reference/forces/senior-officers',
      },
    ],
  },
  {
    domain: 'Crimes & Outcomes',
    count: '5 endpoints',
    summary: 'Anonymised street-level crimes, snap-point lookups, unmapped force incidents, and case histories.',
    to: '/docs/reference/crimes/street-level-crimes',
    items: [
      {
        method: 'GET | POST',
        path: '/api/crimes-street/{category}',
        label: 'Crimes within a 1-mile radius point or custom lat/lng polygon',
        to: '/docs/reference/crimes/street-level-crimes',
      },
      {
        method: 'GET | POST',
        path: '/api/outcomes-at-location',
        label: 'Street-level outcomes by location ID, 1-mile radius, or polygon',
        to: '/docs/reference/crimes/street-level-outcomes',
      },
      {
        method: 'GET',
        path: '/api/crimes-at-location',
        label: 'Crimes mapped to an exact location_id or nearest snap point',
        to: '/docs/reference/crimes/crimes-at-location',
      },
      {
        method: 'GET',
        path: '/api/crimes-no-location',
        label: 'Crimes for a force that could not be mapped to a snap point',
        to: '/docs/reference/crimes/crimes-no-location',
      },
      {
        method: 'GET',
        path: '/api/outcomes-for-crime/{persistent_id}',
        label: 'Full chronological outcome history for a 64-char persistent_id',
        to: '/docs/reference/crimes/outcomes-for-crime',
      },
    ],
  },
  {
    domain: 'Neighbourhood Policing',
    count: '7 endpoints',
    summary: 'Coordinate-to-neighbourhood resolution, KML perimeter boundaries, local teams, events, and priorities.',
    to: '/docs/reference/neighbourhoods/locate-neighbourhood',
    items: [
      {
        method: 'GET',
        path: '/api/locate-neighbourhood',
        label: 'Find the force and neighbourhood ID covering a lat,lng point',
        to: '/docs/reference/neighbourhoods/locate-neighbourhood',
      },
      {
        method: 'GET',
        path: '/api/{force_id}/neighbourhoods',
        label: 'List all neighbourhood IDs and names within a police force',
        to: '/docs/reference/neighbourhoods/list-neighbourhoods',
      },
      {
        method: 'GET',
        path: '/api/{force_id}/{neighbourhood_id}',
        label: 'Neighbourhood profile, centre point, stations, and links',
        to: '/docs/reference/neighbourhoods/specific-neighbourhood',
      },
      {
        method: 'GET',
        path: '/api/{force_id}/{neighbourhood_id}/boundary',
        label: 'Ordered lat/lng vertices defining the neighbourhood perimeter',
        to: '/docs/reference/neighbourhoods/neighbourhood-boundary',
      },
      {
        method: 'GET',
        path: '/api/{force_id}/{neighbourhood_id}/people',
        label: 'Local sergeants, constables, and PCSOs assigned to the beat',
        to: '/docs/reference/neighbourhoods/neighbourhood-team',
      },
      {
        method: 'GET',
        path: '/api/{force_id}/{neighbourhood_id}/events',
        label: 'Scheduled community consultations, surgeries, and bike drives',
        to: '/docs/reference/neighbourhoods/neighbourhood-events',
      },
      {
        method: 'GET',
        path: '/api/{force_id}/{neighbourhood_id}/priorities',
        label: 'Resident-agreed policing issues and actions taken by officers',
        to: '/docs/reference/neighbourhoods/neighbourhood-priorities',
      },
    ],
  },
  {
    domain: 'Stop & Search',
    count: '4 endpoints',
    summary: 'Individual stop and search records with statutory power, object of search, demographics, and outcome.',
    to: '/docs/reference/stop-and-search/stops-by-area',
    items: [
      {
        method: 'GET | POST',
        path: '/api/stops-street',
        label: 'Stop and searches within a 1-mile radius or custom polygon',
        to: '/docs/reference/stop-and-search/stops-by-area',
      },
      {
        method: 'GET',
        path: '/api/stops-at-location',
        label: 'Stop and searches mapped to a specific snap-point location_id',
        to: '/docs/reference/stop-and-search/stops-by-location',
      },
      {
        method: 'GET',
        path: '/api/stops-no-location',
        label: 'Unmapped stop and searches reported by a specific police force',
        to: '/docs/reference/stop-and-search/stops-no-location',
      },
      {
        method: 'GET',
        path: '/api/stops-force',
        label: 'All geocoded and unmapped stop and searches for a force',
        to: '/docs/reference/stop-and-search/stops-by-force',
      },
    ],
  },
];

const GUARDRAILS: GuardrailItem[] = [
  {
    code: 'HTTP 429',
    title: '15 req/s leaky-bucket rate limit',
    detail:
      'Sustained calls are capped at 15 requests/second with a 30-request burst capacity. Pace batch loops and retry 429 responses with exponential backoff.',
    to: '/docs/guides/handle-rate-limits',
    linkLabel: 'Rate-limit & retry guide →',
  },
  {
    code: 'HTTP 503',
    title: '10,000-record custom polygon cap',
    detail:
      'Spatial endpoints do not paginate. If a custom poly boundary matches over 10,000 crimes or outcomes in a month, the API returns HTTP 503.',
    to: '/docs/guides/query-custom-polygons',
    linkLabel: 'Polygon tiling guide →',
  },
  {
    code: 'HTTP 400',
    title: '4,094-character GET URI limit',
    detail:
      'GET requests longer than 4,094 characters fail with HTTP 400. Submit multi-vertex neighbourhood boundaries over POST with form-urlencoded bodies.',
    to: '/docs/guides/query-custom-polygons#use-post-for-complex-polygons',
    linkLabel: 'POST polygon examples →',
  },
  {
    code: 'PRIVACY',
    title: '750,000+ anonymised map snap points',
    detail:
      'Coordinates are snapped to master points representing at least 8 postal dwellings ("On or near..."). Cluster markers when multiple incidents share a street.id.',
    to: '/docs/concepts/location-anonymisation',
    linkLabel: 'Snap-point anonymisation →',
  },
  {
    code: 'COVERAGE',
    title: 'Scotland, PSNI, and BTP boundaries',
    detail:
      'Only BTP reports railway data in Scotland, PSNI omits outcomes and stop-and-search, and /api/forces excludes btp from its 44-force list.',
    to: '/docs/concepts/forces-and-coverage',
    linkLabel: 'Force coverage rules →',
  },
  {
    code: 'SCHEMA',
    title: '15 crime slugs & 28 outcome codes',
    detail:
      'Reconcile plain-string outcome_status.category names on crime endpoints with structured { code, name } outcome objects and 64-char persistent_id hashes.',
    to: '/docs/concepts/crime-categories-and-outcomes',
    linkLabel: 'Category & outcome tables →',
  },
];

function Hero() {
  const mode = usePoliceQueryMode();
  const isPolygon = mode === 'polygon';
  const [scenario, setScenario] = useState<HeroScenarioKey>('crimes');

  const isSpatialScenario = scenario === 'crimes' || scenario === 'stops';
  const activeMethod = isSpatialScenario && isPolygon ? 'POST' : 'GET';

  const endpointPath =
    scenario === 'crimes'
      ? '/api/crimes-street/all-crime'
      : scenario === 'locate'
        ? '/api/locate-neighbourhood'
        : '/api/stops-street';

  const requestUrl =
    scenario === 'crimes'
      ? isPolygon
        ? 'https://data.police.uk/api/crimes-street/all-crime'
        : 'https://data.police.uk/api/crimes-street/all-crime?date=2024-01&lat=52.629729&lng=-1.131592'
      : scenario === 'locate'
        ? 'https://data.police.uk/api/locate-neighbourhood?q=51.500617,-0.124629'
        : isPolygon
          ? 'https://data.police.uk/api/stops-street'
          : 'https://data.police.uk/api/stops-street?date=2024-01&lat=52.629729&lng=-1.131592';

  const docLinkForScenario =
    scenario === 'crimes'
      ? '/docs/reference/crimes/street-level-crimes'
      : scenario === 'locate'
        ? '/docs/reference/neighbourhoods/locate-neighbourhood'
        : '/docs/reference/stop-and-search/stops-by-area';

  return (
    <header className={styles.jumbotron}>
      <div className="container">
        {/* Top Centered Jumbotron Header */}
        <div className={styles.jumboHeader}>
          <div className={styles.jumboPills}>
            <span className={styles.jumboPillPrimary}>
              <span className={styles.statusDot} aria-hidden="true" />
              data.police.uk Open Data API
            </span>
            <span className={styles.jumboPillDivider} aria-hidden="true">
              ·
            </span>
            <span className={styles.jumboPillSecondary}>
              Public REST JSON · Open Government Licence v3.0
            </span>
          </div>

          <Heading as="h1" className={styles.jumboTitle}>
            Explore UK street-level crime, policing boundaries, and justice outcomes
          </Heading>

          <p className={styles.jumboSubtitle}>
            Query monthly anonymised crime incidents, case histories, neighbourhood
            policing teams, and stop and search datasets across 43 England &amp; Wales
            territorial forces, the Police Service of Northern Ireland, and the
            British Transport Police.
          </p>

          <div className={styles.jumboActions}>
            <Link
              className={styles.jumboPrimaryBtn}
              to="/docs/get-started/check-data-availability">
              Start 4-step quickstart
            </Link>
            <Link
              className={styles.jumboSecondaryBtn}
              to="/docs/reference/authentication-and-limits">
              Explore 21 API endpoints
            </Link>
            <Link
              className={styles.jumboGhostBtn}
              to="/docs/get-started/changelog">
              View force dataset caveats →
            </Link>
          </div>
        </div>

        {/* Centerpiece Interactive API Workbench Deck */}
        <div
          className={styles.workbench}
          aria-label="Interactive UK Police Data API Explorer">
          {/* Workbench Control Bar */}
          <div className={styles.workbenchToolbar}>
            <div className={styles.workbenchTabs} role="tablist" aria-label="Sample API workflows">
              <button
                type="button"
                role="tab"
                aria-selected={scenario === 'crimes'}
                className={clsx(
                  styles.workbenchTab,
                  scenario === 'crimes' && styles.workbenchTabActive,
                )}
                onClick={() => setScenario('crimes')}>
                <span className={styles.tabIndicator} aria-hidden="true" />
                Street-level crimes
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={scenario === 'locate'}
                className={clsx(
                  styles.workbenchTab,
                  scenario === 'locate' && styles.workbenchTabActive,
                )}
                onClick={() => setScenario('locate')}>
                <span className={styles.tabIndicator} aria-hidden="true" />
                Locate neighbourhood
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={scenario === 'stops'}
                className={clsx(
                  styles.workbenchTab,
                  scenario === 'stops' && styles.workbenchTabActive,
                )}
                onClick={() => setScenario('stops')}>
                <span className={styles.tabIndicator} aria-hidden="true" />
                Stop and search
              </button>
            </div>

            <div className={styles.workbenchControls}>
              {isSpatialScenario && (
                <div
                  className={styles.inlineModeSwitch}
                  role="group"
                  aria-label="Switch spatial query mode">
                  <button
                    type="button"
                    className={clsx(
                      styles.inlineModeBtn,
                      !isPolygon && styles.inlineModeBtnActivePoint,
                    )}
                    onClick={() => setPoliceQueryMode('point')}>
                    1-Mile Point (GET)
                  </button>
                  <button
                    type="button"
                    className={clsx(
                      styles.inlineModeBtn,
                      isPolygon && styles.inlineModeBtnActivePoly,
                    )}
                    onClick={() => setPoliceQueryMode('polygon')}>
                    Custom Polygon (POST)
                  </button>
                </div>
              )}
              <Link to={docLinkForScenario} className={styles.workbenchDocLink}>
                Endpoint reference →
              </Link>
            </div>
          </div>

          {/* URL Address Bar */}
          <div className={styles.addressBar}>
            <span
              className={
                activeMethod === 'POST'
                  ? styles.addressMethodPost
                  : styles.addressMethodGet
              }>
              {activeMethod}
            </span>
            <code className={styles.addressUrl}>{requestUrl}</code>
            <div className={styles.addressMeta}>
              <span className={styles.addressChip}>No Auth Required</span>
              <span className={styles.addressStatus}>200 OK · JSON</span>
            </div>
          </div>

          {/* Two-column Split Request & Response Panes */}
          <div className={styles.workbenchPanes}>
            <div className={styles.requestPane}>
              <div className={styles.paneHeaderRow}>
                <span className={styles.paneTitle}>
                  HTTP Request ({endpointPath})
                </span>
                <span className={styles.paneSubtitle}>
                  {isSpatialScenario
                    ? isPolygon
                      ? 'application/x-www-form-urlencoded body'
                      : '1-mile radius around Leicester (52.6297, -1.1315)'
                    : 'Westminster coordinates (51.5006, -0.1246)'}
                </span>
              </div>
              {scenario === 'crimes' && !isPolygon && (
                <pre className={styles.workbenchCode}>
                  <code>
                    <span className={styles.tokenCmd}>curl</span>{' '}
                    <span className={styles.tokenFlag}>--request</span> GET{' '}
                    <span className={styles.tokenPunct}>\</span>
                    {'\n  '}
                    <span className={styles.tokenFlag}>--url</span>{' '}
                    <span className={styles.tokenString}>
                      &quot;https://data.police.uk/api/crimes-street/all-crime?date=2024-01&amp;lat=52.629729&amp;lng=-1.131592&quot;
                    </span>
                  </code>
                </pre>
              )}
              {scenario === 'crimes' && isPolygon && (
                <pre className={styles.workbenchCode}>
                  <code>
                    <span className={styles.tokenCmd}>curl</span>{' '}
                    <span className={styles.tokenFlag}>--request</span> POST{' '}
                    <span className={styles.tokenPunct}>\</span>
                    {'\n  '}
                    <span className={styles.tokenFlag}>--url</span>{' '}
                    <span className={styles.tokenString}>
                      &quot;https://data.police.uk/api/crimes-street/all-crime&quot;
                    </span>{' '}
                    <span className={styles.tokenPunct}>\</span>
                    {'\n  '}
                    <span className={styles.tokenFlag}>--header</span>{' '}
                    <span className={styles.tokenString}>
                      &quot;Content-Type: application/x-www-form-urlencoded&quot;
                    </span>{' '}
                    <span className={styles.tokenPunct}>\</span>
                    {'\n  '}
                    <span className={styles.tokenFlag}>--data</span>{' '}
                    <span className={styles.tokenString}>
                      &quot;date=2024-01&amp;poly=52.268,0.543:52.794,0.238:52.130,0.478&quot;
                    </span>
                  </code>
                </pre>
              )}
              {scenario === 'locate' && (
                <pre className={styles.workbenchCode}>
                  <code>
                    <span className={styles.tokenCmd}>curl</span>{' '}
                    <span className={styles.tokenFlag}>--request</span> GET{' '}
                    <span className={styles.tokenPunct}>\</span>
                    {'\n  '}
                    <span className={styles.tokenFlag}>--url</span>{' '}
                    <span className={styles.tokenString}>
                      &quot;https://data.police.uk/api/locate-neighbourhood?q=51.500617,-0.124629&quot;
                    </span>
                  </code>
                </pre>
              )}
              {scenario === 'stops' && !isPolygon && (
                <pre className={styles.workbenchCode}>
                  <code>
                    <span className={styles.tokenCmd}>curl</span>{' '}
                    <span className={styles.tokenFlag}>--request</span> GET{' '}
                    <span className={styles.tokenPunct}>\</span>
                    {'\n  '}
                    <span className={styles.tokenFlag}>--url</span>{' '}
                    <span className={styles.tokenString}>
                      &quot;https://data.police.uk/api/stops-street?date=2024-01&amp;lat=52.629729&amp;lng=-1.131592&quot;
                    </span>
                  </code>
                </pre>
              )}
              {scenario === 'stops' && isPolygon && (
                <pre className={styles.workbenchCode}>
                  <code>
                    <span className={styles.tokenCmd}>curl</span>{' '}
                    <span className={styles.tokenFlag}>--request</span> POST{' '}
                    <span className={styles.tokenPunct}>\</span>
                    {'\n  '}
                    <span className={styles.tokenFlag}>--url</span>{' '}
                    <span className={styles.tokenString}>
                      &quot;https://data.police.uk/api/stops-street&quot;
                    </span>{' '}
                    <span className={styles.tokenPunct}>\</span>
                    {'\n  '}
                    <span className={styles.tokenFlag}>--header</span>{' '}
                    <span className={styles.tokenString}>
                      &quot;Content-Type: application/x-www-form-urlencoded&quot;
                    </span>{' '}
                    <span className={styles.tokenPunct}>\</span>
                    {'\n  '}
                    <span className={styles.tokenFlag}>--data</span>{' '}
                    <span className={styles.tokenString}>
                      &quot;date=2024-01&amp;poly=52.268,0.543:52.794,0.238:52.130,0.478&quot;
                    </span>
                  </code>
                </pre>
              )}

              <div className={styles.requestFootNote}>
                {scenario === 'crimes' && (
                  <span>
                    Pass <code>persistent_id</code> to{' '}
                    <code>/api/outcomes-for-crime/&#123;id&#125;</code> for full
                    case history, or <code>location.street.id</code> to{' '}
                    <code>/api/crimes-at-location</code>.
                  </span>
                )}
                {scenario === 'locate' && (
                  <span>
                    Chain the returned <code>force</code> and{' '}
                    <code>neighbourhood</code> into{' '}
                    <code>/api/&#123;force&#125;/&#123;id&#125;/boundary</code>,{' '}
                    <code>/people</code>, <code>/events</code>, and{' '}
                    <code>/priorities</code>.
                  </span>
                )}
                {scenario === 'stops' && (
                  <span>
                    Check <code>/api/crimes-street-dates</code> first to verify
                    which forces published stop and search records for your
                    target month.
                  </span>
                )}
              </div>
            </div>

            <div className={styles.responsePane}>
              <div className={styles.paneHeaderRow}>
                <span className={styles.paneTitle}>JSON Response Payload</span>
                <span className={styles.paneSubtitle}>
                  {scenario === 'crimes'
                    ? 'Anonymised street snap-point + latest outcome'
                    : scenario === 'locate'
                      ? 'Territorial force ID + neighbourhood team code'
                      : 'PACE statutory power + search object + outcome'}
                </span>
              </div>
              {scenario === 'crimes' && (
                <pre className={styles.workbenchCode}>
                  <code>
                    <span className={styles.tokenPunct}>[&#123;</span>
                    {'\n  '}
                    <span className={styles.tokenKey}>&quot;category&quot;</span>
                    <span className={styles.tokenPunct}>: </span>
                    <span className={styles.tokenString}>
                      &quot;bicycle-theft&quot;
                    </span>
                    <span className={styles.tokenPunct}>,</span>
                    {'\n  '}
                    <span className={styles.tokenKey}>
                      &quot;location_type&quot;
                    </span>
                    <span className={styles.tokenPunct}>: </span>
                    <span className={styles.tokenString}>&quot;Force&quot;</span>
                    <span className={styles.tokenPunct}>,</span>
                    {'\n  '}
                    <span className={styles.tokenKey}>&quot;location&quot;</span>
                    <span className={styles.tokenPunct}>: &#123;</span>
                    {'\n    '}
                    <span className={styles.tokenKey}>&quot;latitude&quot;</span>
                    <span className={styles.tokenPunct}>: </span>
                    <span className={styles.tokenString}>
                      &quot;52.629043&quot;
                    </span>
                    <span className={styles.tokenPunct}>, </span>
                    <span className={styles.tokenKey}>&quot;longitude&quot;</span>
                    <span className={styles.tokenPunct}>: </span>
                    <span className={styles.tokenString}>
                      &quot;-1.148962&quot;
                    </span>
                    <span className={styles.tokenPunct}>,</span>
                    {'\n    '}
                    <span className={styles.tokenKey}>&quot;street&quot;</span>
                    <span className={styles.tokenPunct}>: &#123; </span>
                    <span className={styles.tokenKey}>&quot;id&quot;</span>
                    <span className={styles.tokenPunct}>: </span>
                    <span className={styles.tokenNumber}>1737492</span>
                    <span className={styles.tokenPunct}>, </span>
                    <span className={styles.tokenKey}>&quot;name&quot;</span>
                    <span className={styles.tokenPunct}>: </span>
                    <span className={styles.tokenString}>
                      &quot;On or near Roman Street&quot;
                    </span>
                    <span className={styles.tokenPunct}> &#125;</span>
                    {'\n  '}
                    <span className={styles.tokenPunct}>&#125;,</span>
                    {'\n  '}
                    <span className={styles.tokenKey}>
                      &quot;persistent_id&quot;
                    </span>
                    <span className={styles.tokenPunct}>: </span>
                    <span className={styles.tokenString}>
                      &quot;fef00968b9b066ad38660e64f6e746eb...&quot;
                    </span>
                    <span className={styles.tokenPunct}>,</span>
                    {'\n  '}
                    <span className={styles.tokenKey}>&quot;month&quot;</span>
                    <span className={styles.tokenPunct}>: </span>
                    <span className={styles.tokenString}>
                      &quot;2024-01&quot;
                    </span>
                    <span className={styles.tokenPunct}>,</span>
                    {'\n  '}
                    <span className={styles.tokenKey}>
                      &quot;outcome_status&quot;
                    </span>
                    <span className={styles.tokenPunct}>: &#123; </span>
                    <span className={styles.tokenKey}>&quot;category&quot;</span>
                    <span className={styles.tokenPunct}>: </span>
                    <span className={styles.tokenString}>
                      &quot;Investigation complete; no suspect identified&quot;
                    </span>
                    <span className={styles.tokenPunct}> &#125;</span>
                    {'\n'}
                    <span className={styles.tokenPunct}>&#125;]</span>
                  </code>
                </pre>
              )}
              {scenario === 'locate' && (
                <pre className={styles.workbenchCode}>
                  <code>
                    <span className={styles.tokenPunct}>&#123;</span>
                    {'\n  '}
                    <span className={styles.tokenKey}>&quot;force&quot;</span>
                    <span className={styles.tokenPunct}>: </span>
                    <span className={styles.tokenString}>
                      &quot;metropolitan&quot;
                    </span>
                    <span className={styles.tokenPunct}>,</span>
                    {'\n  '}
                    <span className={styles.tokenKey}>
                      &quot;neighbourhood&quot;
                    </span>
                    <span className={styles.tokenPunct}>: </span>
                    <span className={styles.tokenString}>
                      &quot;E05013806N&quot;
                    </span>
                    {'\n'}
                    <span className={styles.tokenPunct}>&#125;</span>
                  </code>
                </pre>
              )}
              {scenario === 'stops' && (
                <pre className={styles.workbenchCode}>
                  <code>
                    <span className={styles.tokenPunct}>[&#123;</span>
                    {'\n  '}
                    <span className={styles.tokenKey}>&quot;type&quot;</span>
                    <span className={styles.tokenPunct}>: </span>
                    <span className={styles.tokenString}>
                      &quot;Person search&quot;
                    </span>
                    <span className={styles.tokenPunct}>,</span>
                    {'\n  '}
                    <span className={styles.tokenKey}>
                      &quot;datetime&quot;
                    </span>
                    <span className={styles.tokenPunct}>: </span>
                    <span className={styles.tokenString}>
                      &quot;2024-01-04T07:41:00+00:00&quot;
                    </span>
                    <span className={styles.tokenPunct}>,</span>
                    {'\n  '}
                    <span className={styles.tokenKey}>
                      &quot;age_range&quot;
                    </span>
                    <span className={styles.tokenPunct}>: </span>
                    <span className={styles.tokenString}>
                      &quot;10-17&quot;
                    </span>
                    <span className={styles.tokenPunct}>,</span>
                    {'\n  '}
                    <span className={styles.tokenKey}>
                      &quot;legislation&quot;
                    </span>
                    <span className={styles.tokenPunct}>: </span>
                    <span className={styles.tokenString}>
                      &quot;Police and Criminal Evidence Act 1984 (section 1)&quot;
                    </span>
                    <span className={styles.tokenPunct}>,</span>
                    {'\n  '}
                    <span className={styles.tokenKey}>
                      &quot;object_of_search&quot;
                    </span>
                    <span className={styles.tokenPunct}>: </span>
                    <span className={styles.tokenString}>
                      &quot;Offensive weapons&quot;
                    </span>
                    <span className={styles.tokenPunct}>,</span>
                    {'\n  '}
                    <span className={styles.tokenKey}>&quot;outcome&quot;</span>
                    <span className={styles.tokenPunct}>: </span>
                    <span className={styles.tokenString}>
                      &quot;A no further action disposal&quot;
                    </span>
                    {'\n'}
                    <span className={styles.tokenPunct}>&#125;]</span>
                  </code>
                </pre>
              )}
            </div>
          </div>

          {/* Bottom Spec Strip inside Workbench */}
          <dl
            className={styles.workbenchFooter}
            aria-label="Key API technical parameters">
            <div className={styles.specCell}>
              <dt className={styles.specLabel}>Base endpoint</dt>
              <dd className={styles.specValue}>
                <code>https://data.police.uk/api</code>
              </dd>
            </div>
            <div className={styles.specCell}>
              <dt className={styles.specLabel}>Rate controller</dt>
              <dd className={styles.specValue}>
                15 req/s sustained · 30 burst (Leaky bucket)
              </dd>
            </div>
            <div className={styles.specCell}>
              <dt className={styles.specLabel}>Spatial limits</dt>
              <dd className={styles.specValue}>
                10,000 records/polygon · 4,094-char GET max
              </dd>
            </div>
            <div className={styles.specCell}>
              <dt className={styles.specLabel}>Coverage</dt>
              <dd className={styles.specValue}>
                43 E&amp;W forces + PSNI + BTP (750k+ snap points)
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="UK Police Data API Documentation"
      description="Developer documentation for the data.police.uk Open Data API: street-level crime, police outcomes, neighbourhood teams, and stop and search data.">
      <Hero />
      <main className="container">
        {/* 1. Four-step Quickstart strip */}
        <section className={styles.section}>
          <div className={styles.sectionHeaderRow}>
            <div>
              <span className={styles.sectionKicker}>Onboarding tutorial</span>
              <Heading as="h2" className={styles.sectionTitle}>
                Go from zero to your first geospatial query in four steps
              </Heading>
              <p className={styles.sectionSubtitle}>
                No API keys or registration required. Follow the linear
                quickstart to inspect release dates, forces, street crimes, and
                neighbourhood boundaries.
              </p>
            </div>
            <Link
              to="/docs/get-started/introduction"
              className={styles.sectionHeaderLink}>
              Read portal overview →
            </Link>
          </div>

          <ol className={styles.stepsStrip}>
            {QUICKSTART_STEPS.map((item) => (
              <li key={item.to} className={styles.stepItem}>
                <Link to={item.to} className={styles.stepLink}>
                  <div className={styles.stepTop}>
                    <span className={styles.stepBadge}>Step {item.step}</span>
                    <span className={styles.stepArrow} aria-hidden="true">
                      →
                    </span>
                  </div>
                  <Heading as="h3" className={styles.stepTitle}>
                    {item.title}
                  </Heading>
                  <p className={styles.stepDescription}>{item.description}</p>
                  <code className={styles.stepEndpoint}>{item.endpoint}</code>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        {/* 2. Spatial query modes comparison banner */}
        <section className={styles.section}>
          <div className={styles.spatialCard}>
            <div className={styles.spatialIntro}>
              <span className={styles.sectionKicker}>Interactive spatial tooling</span>
              <Heading as="h2" className={styles.spatialTitle}>
                Two spatial query modes across crime, outcome, and stop &amp;
                search endpoints
              </Heading>
              <p className={styles.spatialLead}>
                Use the <strong>Point (GET) / Polygon (POST)</strong> toggle in
                the top navigation bar to switch every spatial endpoint banner
                and code block in the portal between 1-mile circle lookups and
                custom boundary polygons.
              </p>
              <Link
                to="/docs/guides/query-custom-polygons"
                className={styles.spatialCta}>
                Read the custom polygon POST guide →
              </Link>
            </div>

            <div className={styles.spatialComparison}>
              <div className={styles.spatialModeBox}>
                <div className={styles.spatialModeHeader}>
                  <span className={styles.modeTagGet}>GET</span>
                  <strong>1-mile radius point query</strong>
                </div>
                <p className={styles.spatialModeText}>
                  Pass <code>lat</code>, <code>lng</code>, and optional{' '}
                  <code>date</code> (`YYYY-MM`) in the query string to retrieve
                  all incidents snapped to map points within 1 mile.
                </p>
                <code className={styles.spatialModeSample}>
                  ?date=2024-01&amp;lat=52.629729&amp;lng=-1.131592
                </code>
              </div>

              <div className={styles.spatialModeBox}>
                <div className={styles.spatialModeHeader}>
                  <span className={styles.modeTagPost}>POST</span>
                  <strong>Custom boundary polygon query</strong>
                </div>
                <p className={styles.spatialModeText}>
                  Pass colon-separated <code>lat,lng:lat,lng:...</code> vertices
                  in a <code>poly</code> form body over <code>POST</code> to
                  bypass the 4,094-character <code>GET</code> URI limit.
                </p>
                <code className={styles.spatialModeSample}>
                  poly=52.268,0.543:52.794,0.238:52.130,0.478
                </code>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Complete 21-Endpoint Directory grouped by domain */}
        <section className={styles.section}>
          <div className={styles.sectionHeaderRow}>
            <div>
              <span className={styles.sectionKicker}>Complete API directory</span>
              <Heading as="h2" className={styles.sectionTitle}>
                Explore all 21 public endpoints across 5 policing domains
              </Heading>
              <p className={styles.sectionSubtitle}>
                Jump directly to any endpoint specification for parameter
                tables, response schemas, and runnable curl and JavaScript
                examples.
              </p>
            </div>
            <Link
              to="/docs/reference/authentication-and-limits"
              className={styles.sectionHeaderLink}>
              Authentication &amp; rate limits →
            </Link>
          </div>

          <div className={styles.directoryGrid}>
            {ENDPOINT_GROUPS.map((group) => (
              <div key={group.domain} className={styles.domainCard}>
                <div className={styles.domainCardHeader}>
                  <div>
                    <Heading as="h3" className={styles.domainTitle}>
                      <Link to={group.to}>{group.domain}</Link>
                    </Heading>
                    <p className={styles.domainSummary}>{group.summary}</p>
                  </div>
                  <span className={styles.domainCount}>{group.count}</span>
                </div>

                <ul className={styles.endpointList}>
                  {group.items.map((ep) => (
                    <li key={ep.to} className={styles.endpointListItem}>
                      <Link to={ep.to} className={styles.endpointLink}>
                        <div className={styles.endpointRouteRow}>
                          <span
                            className={
                              ep.method === 'GET | POST'
                                ? styles.epMethodDual
                                : styles.epMethodGet
                            }>
                            {ep.method}
                          </span>
                          <code className={styles.epPath}>{ep.path}</code>
                        </div>
                        <span className={styles.epLabel}>{ep.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Operational Guardrails & Domain Concepts */}
        <section className={styles.section}>
          <div className={styles.sectionHeaderRow}>
            <div>
              <span className={styles.sectionKicker}>
                Architecture &amp; data integrity
              </span>
              <Heading as="h2" className={styles.sectionTitle}>
                Operational guardrails and UK policing data concepts
              </Heading>
              <p className={styles.sectionSubtitle}>
                Avoid silent data omissions and HTTP 400, 429, or 503 failures
                by designing around the API&apos;s anonymisation and
                jurisdictional rules.
              </p>
            </div>
          </div>

          <div className={styles.guardrailGrid}>
            {GUARDRAILS.map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className={styles.guardrailCard}>
                <div className={styles.guardrailHeader}>
                  <span className={styles.guardrailCode}>{item.code}</span>
                  <Heading as="h3" className={styles.guardrailTitle}>
                    {item.title}
                  </Heading>
                </div>
                <p className={styles.guardrailDetail}>{item.detail}</p>
                <span className={styles.guardrailLink}>{item.linkLabel}</span>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </Layout>
  );
}
