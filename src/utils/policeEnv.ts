import {useSyncExternalStore} from 'react';

export type PoliceQueryMode = 'point' | 'polygon';

export const MODE_LABELS: Record<PoliceQueryMode, string> = {
  point: 'Point (GET)',
  polygon: 'Polygon (POST)',
};

const STORAGE_KEY = 'police-uk-docs-mode';
const CHANGE_EVENT = 'police-uk-mode-change';
const DEFAULT_MODE: PoliceQueryMode = 'point';

function readMode(): PoliceQueryMode {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'polygon'
      ? 'polygon'
      : DEFAULT_MODE;
  } catch {
    return DEFAULT_MODE;
  }
}

export function setPoliceQueryMode(mode: PoliceQueryMode): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    memoryMode = mode;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

let memoryMode: PoliceQueryMode | null = null;

function subscribe(onChange: () => void): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) onChange();
  };
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener('storage', onStorage);
  };
}

/** Current query mode. Renders as point (GET) on the server, then the saved choice on the client. */
export function usePoliceQueryMode(): PoliceQueryMode {
  return useSyncExternalStore(
    subscribe,
    () => memoryMode ?? readMode(),
    () => DEFAULT_MODE,
  );
}

const DEFAULT_POLY = '52.268,0.543:52.794,0.238:52.130,0.478';

/**
 * Rewrites spatial point GET examples in a code block to custom polygon POST examples
 * when the navbar switch is set to Polygon (POST).
 */
export function toPolygonCode(code: string): string {
  // Only transform blocks that contain spatial lat/lng queries
  if (!/lat=52\.629729/.test(code) && !/lat:\s*["']?52\.629729/.test(code)) {
    return code;
  }

  let updated = code;

  // Transform curl GET point query into curl POST polygon query
  updated = updated.replace(
    /curl --request GET \\\n\s+--url "(https:\/\/data\.police\.uk\/api\/(?:crimes-street\/[a-z-]+|outcomes-at-location|stops-street))\?date=([0-9-]+)&lat=52\.629729&lng=-1\.131592"/g,
    `curl --request POST \\\n  --url "$1" \\\n  --header "Content-Type: application/x-www-form-urlencoded" \\\n  --data "date=$2&poly=${DEFAULT_POLY}"`,
  );

  // Transform JavaScript URLSearchParams / fetch GET point query into POST polygon query
  updated = updated.replace(
    /const params = new URLSearchParams\(\{\n\s+date: "([0-9-]+)",\n\s+lat: "52\.629729",\n\s+lng: "-1\.131592",\n\s+\}\);\n\n\s+const response = await fetch\(`\$\{BASE_URL\}(\/[^?]+)\?\$\{params\}`\);/g,
    `const body = new URLSearchParams({\n    date: "$1",\n    poly: "${DEFAULT_POLY}",\n  });\n\n  const response = await fetch(\`\${BASE_URL}$2\`, {\n    method: "POST",\n    headers: {\n      "Content-Type": "application/x-www-form-urlencoded",\n    },\n    body,\n  });`,
  );

  return updated;
}

