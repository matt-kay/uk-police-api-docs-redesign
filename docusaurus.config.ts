import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'UK Police Data API',
  tagline: 'Explore street-level crime, outcome, neighbourhood policing, and stop and search open data across England, Wales, and Northern Ireland',
  favicon: 'img/police-uk-icon.svg',

  future: {
    v4: true,
  },

  url: 'https://your-docusaurus-site.example.com',
  baseUrl: '/',

  organizationName: 'matt-kay',
  projectName: 'uk-police-api-docs-redesign',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/matt-kay/uk-police-api-docs-redesign/edit/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'UK Police Data API',
      logo: {
        alt: 'UK Police Data API',
        src: 'img/police-uk-icon.svg',
        height: 28,
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'getStartedSidebar',
          position: 'left',
          label: 'Get started',
        },
        {
          type: 'docSidebar',
          sidebarId: 'guidesSidebar',
          position: 'left',
          label: 'Guides & concepts',
        },
        {
          type: 'docSidebar',
          sidebarId: 'referenceSidebar',
          position: 'left',
          label: 'API reference',
        },
        {
          type: 'custom-envToggle',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Get started',
          items: [
            {label: 'Introduction', to: '/docs/get-started/introduction'},
            {label: 'Check dataset availability', to: '/docs/get-started/check-data-availability'},
            {label: 'Explore police forces', to: '/docs/get-started/explore-forces'},
            {label: 'Query street-level crimes', to: '/docs/get-started/query-street-crimes'},
            {label: 'Find a neighbourhood team', to: '/docs/get-started/locate-neighbourhood-team'},
          ],
        },
        {
          title: 'Guides & concepts',
          items: [
            {label: 'Query custom polygons', to: '/docs/guides/query-custom-polygons'},
            {label: 'Track crime outcomes', to: '/docs/guides/track-crime-outcomes'},
            {label: 'Analyze stop and search data', to: '/docs/guides/analyze-stop-and-search'},
            {label: 'Handle rate limits (15 req/s)', to: '/docs/guides/handle-rate-limits'},
            {label: 'Location anonymisation', to: '/docs/concepts/location-anonymisation'},
          ],
        },
        {
          title: 'API endpoints',
          items: [
            {label: 'Authentication & rate limits', to: '/docs/reference/authentication-and-limits'},
            {label: 'Street-level crimes', to: '/docs/reference/crimes/street-level-crimes'},
            {label: 'Street-level outcomes', to: '/docs/reference/crimes/street-level-outcomes'},
            {label: 'Locate a neighbourhood', to: '/docs/reference/neighbourhoods/locate-neighbourhood'},
            {label: 'Stop and searches by area', to: '/docs/reference/stop-and-search/stops-by-area'},
          ],
        },
        {
          title: 'Resources',
          items: [
            {label: 'Changelog & known issues', to: '/docs/get-started/changelog'},
            {label: 'Crime categories & outcomes', to: '/docs/concepts/crime-categories-and-outcomes'},
            {label: 'Forces & jurisdiction coverage', to: '/docs/concepts/forces-and-coverage'},
            {label: 'Official data.police.uk portal', href: 'https://data.police.uk/docs/'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Kayode Matthew. Built with Docusaurus. Open data licensed under the Open Government Licence v3.0.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;

