'use client';

import { useCallback, useState } from 'react';
import styles from './index.module.css';

const types = ['read', 'watched', 'listened', 'worked'];
const filterArray = types.map((label) => ({ label, checked: false }));

function Filters() {
  const [filterState, setFilterState] = useState(filterArray);
  const filterCallback = useCallback(
    ({ label, checked }: { label: string; checked: boolean }) => {
      const nextFilterState = filterArray.map(({ label: l }) => ({
        label: l,
        checked: (l === label && !checked) || false,
      }));
      const prevChecked = filterState.find(({ checked: c }) => c);
      const section = document.querySelector(`section[data-type="${label}"]`);
      if (!checked) {
        if (prevChecked && prevChecked.label !== label) {
          const prevSection = document.querySelector(
            `section[data-type="${prevChecked.label}"]`,
          );
          prevSection?.setAttribute('hidden', '');
        }
        section?.removeAttribute('hidden');
      } else {
        section?.setAttribute('hidden', '');
      }
      setFilterState(nextFilterState);
    },
    [filterState],
  );
  return (
    <>
      <p>filter by:</p>
      <fieldset className={styles.fieldSet}>
        {filterState.map(({ label, checked }) => (
          <label
            key={label}
            className={styles.checkbox}
            data-type={label}
            data-checked={checked}
          >
            {label}
            <input
              type='checkbox'
              id={label}
              name='filter'
              readOnly
              checked={checked}
              onClick={() => filterCallback({ label, checked })}
            />
          </label>
        ))}
      </fieldset>
    </>
  );
}

export default Filters;
