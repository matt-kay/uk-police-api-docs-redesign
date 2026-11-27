import React from 'react';
import CodeBlock from '@theme-original/CodeBlock';
import type CodeBlockType from '@theme/CodeBlock';
import type {WrapperProps} from '@docusaurus/types';
import {toPolygonCode, usePoliceQueryMode} from '@site/src/utils/policeEnv';

type Props = WrapperProps<typeof CodeBlockType>;

/**
 * Swaps 1-mile radius Point (GET) spatial code examples for Custom Polygon (POST) examples
 * when the navbar switch is set to Polygon (POST).
 * Add `noenv` to a code fence's info string (```js noenv) to keep it unchanged.
 */
export default function CodeBlockWrapper(props: Props): React.ReactElement {
  const mode = usePoliceQueryMode();
  const {children, metastring} = props as Props & {metastring?: string};
  const optedOut = /\bnoenv\b/.test(metastring ?? '');

  const code =
    mode === 'polygon' && !optedOut && typeof children === 'string'
      ? toPolygonCode(children)
      : children;

  return <CodeBlock {...props}>{code}</CodeBlock>;
}

