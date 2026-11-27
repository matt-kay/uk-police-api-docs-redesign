import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  getStartedSidebar: [
    {
      type: 'category',
      label: 'Welcome',
      collapsed: false,
      items: [
        'get-started/introduction',
        'get-started/changelog',
      ],
    },
    {
      type: 'category',
      label: 'Quickstart tutorial',
      collapsed: false,
      items: [
        'get-started/check-data-availability',
        'get-started/explore-forces',
        'get-started/query-street-crimes',
        'get-started/locate-neighbourhood-team',
      ],
    },
  ],
  guidesSidebar: [
    {
      type: 'category',
      label: 'Integration guides',
      collapsed: false,
      items: [
        'guides/query-custom-polygons',
        'guides/track-crime-outcomes',
        'guides/analyze-stop-and-search',
        'guides/handle-rate-limits',
      ],
    },
    {
      type: 'category',
      label: 'Core concepts',
      collapsed: false,
      items: [
        'concepts/location-anonymisation',
        'concepts/crime-categories-and-outcomes',
        'concepts/forces-and-coverage',
      ],
    },
  ],
  referenceSidebar: [
    'reference/authentication-and-limits',
    {
      type: 'category',
      label: 'Datasets and availability',
      collapsed: false,
      items: [
        'reference/datasets/availability',
        'reference/datasets/crime-last-updated',
        'reference/datasets/crime-categories',
      ],
    },
    {
      type: 'category',
      label: 'Forces',
      collapsed: false,
      items: [
        'reference/forces/list-forces',
        'reference/forces/specific-force',
        'reference/forces/senior-officers',
      ],
    },
    {
      type: 'category',
      label: 'Crimes and outcomes',
      collapsed: false,
      items: [
        'reference/crimes/street-level-crimes',
        'reference/crimes/street-level-outcomes',
        'reference/crimes/crimes-at-location',
        'reference/crimes/crimes-no-location',
        'reference/crimes/outcomes-for-crime',
      ],
    },
    {
      type: 'category',
      label: 'Neighbourhoods',
      collapsed: false,
      items: [
        'reference/neighbourhoods/list-neighbourhoods',
        'reference/neighbourhoods/specific-neighbourhood',
        'reference/neighbourhoods/neighbourhood-boundary',
        'reference/neighbourhoods/neighbourhood-team',
        'reference/neighbourhoods/neighbourhood-events',
        'reference/neighbourhoods/neighbourhood-priorities',
        'reference/neighbourhoods/locate-neighbourhood',
      ],
    },
    {
      type: 'category',
      label: 'Stop and search',
      collapsed: false,
      items: [
        'reference/stop-and-search/stops-by-area',
        'reference/stop-and-search/stops-by-location',
        'reference/stop-and-search/stops-no-location',
        'reference/stop-and-search/stops-by-force',
      ],
    },
  ],
};

export default sidebars;

