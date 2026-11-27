import React from 'react';
import clsx from 'clsx';
import {
  setPoliceQueryMode,
  usePoliceQueryMode,
  type PoliceQueryMode,
} from '@site/src/utils/policeEnv';
import styles from './styles.module.css';

const OPTIONS: {value: PoliceQueryMode; label: string}[] = [
  {value: 'point', label: 'Point (GET)'},
  {value: 'polygon', label: 'Polygon (POST)'},
];

type Props = {
  mobile?: boolean;
  className?: string;
};

/** Navbar switch between Point (GET) and Polygon (POST) spatial query modes. */
export default function EnvToggle({mobile, className}: Props): React.ReactElement {
  const mode = usePoliceQueryMode();

  return (
    <div
      role="radiogroup"
      aria-label="Spatial query mode"
      title="Switch spatial endpoints and code samples between 1-mile radius Point (GET) and Custom Polygon (POST)"
      className={clsx(styles.toggle, mobile && styles.mobile, className)}>
      {OPTIONS.map((option) => {
        const selected = mode === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            className={clsx(
              styles.option,
              selected && styles.selected,
              selected && option.value === 'polygon' && styles.polygon,
            )}
            onClick={() => setPoliceQueryMode(option.value)}>
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

