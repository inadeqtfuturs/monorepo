import type { BaseSyntheticEvent } from 'react';
import styles from './index.module.css';

const types = ['read', 'watched', 'listened', 'worked'];

const filterCallback = (e: BaseSyntheticEvent) => {
  console.log('@--> e', e);
};

function Filters() {
  return (
    <fieldset className={styles.fieldSet}>
      {types.map((val) => (
        <div key={val}>
          <input type='radio' id={val} name='filter' />
          <label htmlFor={val}>{val}</label>
        </div>
      ))}
    </fieldset>
  );
}

export default Filters;
