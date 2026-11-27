import React from 'react';
import clsx from 'clsx';
import {usePoliceQueryMode} from '@site/src/utils/policeEnv';
import styles from './styles.module.css';

type Props = {
  method: 'GET' | 'POST' | 'GET | POST';
  path: string;
  rateLimit?: string;
  spatial?: boolean;
};

const BASE_URL = 'https://data.police.uk';

/**
 * Displays a styled endpoint banner with HTTP method badge(s), full endpoint URL,
 * query mode chip, public access indicator, and rate limit pill.
 */
export default function EndpointBadge({
  method,
  path,
  rateLimit = '15 req/s (burst 30)',
  spatial = false,
}: Props): React.ReactElement {
  const mode = usePoliceQueryMode();
  const fullUrl = BASE_URL + path;

  const activeMethod =
    spatial || method === 'GET | POST'
      ? mode === 'polygon'
        ? 'POST'
        : 'GET'
      : method;

  return (
    <div className={styles.banner}>
      <div className={styles.endpointRow}>
        <span
          className={clsx(
            styles.method,
            activeMethod === 'GET' && styles.get,
            activeMethod === 'POST' && styles.post,
          )}>
          {activeMethod}
        </span>
        {(spatial || method === 'GET | POST') && (
          <span className={styles.altMethod}>
            Supports GET &amp; POST
          </span>
        )}
        <code className={styles.url}>{fullUrl}</code>
      </div>
      <div className={styles.metaRow}>
        <span className={styles.metaLabel}>Auth:</span>
        <span className={styles.publicChip}>Public (No API key)</span>
        <span className={styles.metaDivider} aria-hidden="true">•</span>
        <span className={styles.metaLabel}>Rate limit:</span>
        <code className={styles.authCode}>{rateLimit}</code>
        {(spatial || method === 'GET | POST') && (
          <>
            <span className={styles.metaDivider} aria-hidden="true">•</span>
            <span className={styles.metaLabel}>Active mode:</span>
            <span
              className={clsx(
                styles.modeChip,
                mode === 'polygon' ? styles.modePolygon : styles.modePoint,
              )}>
              {mode === 'polygon' ? 'Polygon (POST)' : 'Point (GET)'}
            </span>
          </>
        )}
      </div>
    </div>
  );
}

