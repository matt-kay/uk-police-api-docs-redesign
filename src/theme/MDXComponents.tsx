import MDXComponents from '@theme-original/MDXComponents';
import EnvUrl from '@site/src/components/EnvUrl';
import EndpointBadge from '@site/src/components/EndpointBadge';

// Makes <EnvUrl /> and <EndpointBadge /> available in every MDX page without an import.
export default {
  ...MDXComponents,
  EnvUrl,
  EndpointBadge,
};

