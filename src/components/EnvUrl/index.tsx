import React from 'react';
import {usePoliceQueryMode} from '@site/src/utils/policeEnv';

type Props = {
  /** Path after https://data.police.uk, for example /api/crimes-street/all-crime */
  path: string;
  /** Optional query string for point vs polygon mode */
  pointQuery?: string;
  polygonQuery?: string;
};

const BASE_URL = 'https://data.police.uk';

/** An endpoint URL that reflects the Point (GET) / Polygon (POST) switch when spatial query strings are provided. */
export default function EnvUrl({path, pointQuery, polygonQuery}: Props): React.ReactElement {
  const mode = usePoliceQueryMode();
  const suffix =
    mode === 'polygon' && polygonQuery
      ? polygonQuery
      : pointQuery
        ? pointQuery
        : '';
  return <code>{BASE_URL + path + suffix}</code>;
}

