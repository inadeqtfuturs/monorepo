import { getChangelogEntries } from '@content';
import React from 'react';
import ChangelogEntry from './components/ChangelogEntry';
import FilteredContent from './components/FilteredContent';
import Filters from './components/Filters';
import styles from './index.module.css';
import generateStructuredData, {
  HEADERS,
} from './utils/generateStructuredData';

// const mapCallback = (x: string, year?: string) => [x, year];

async function Changelog() {
  const changelogEntries = await getChangelogEntries();

  const initEntries = changelogEntries
    .map((x) => ({
      content: generateStructuredData(x.content),
      year: x.frontmatter.title.split(' - ')[0] as string,
      month: x.frontmatter.title.split(' - ')[1],
    }))
    .reduce<Record<string, Record<string, string[]>>>(
      (a, c) => {
        const { content, year } = c;
        const {
          read: initRead,
          watched: initWatched,
          listened: initListened,
          worked: initWorkedOn,
        } = content;

        a.read = {
          ...a.read,
          [year]: [...(a.read?.[year] || []), ...(initRead || [])],
        };
        a.watched = {
          ...a.watched,
          [year]: [...(a.watched?.[year] || []), ...(initWatched || [])],
        };
        a.listened = {
          ...a.listened,
          [year]: [...(a.listened?.[year] || []), ...(initListened || [])],
        };
        a.worked = {
          ...a.worked,
          [year]: [...(a.worked?.[year] || []), ...(initWorkedOn || [])],
        };

        return a;
      },
      HEADERS.reduce<Record<string, Record<string, string[]>>>((acc, curr) => {
        acc[curr.key] = {};
        return acc;
      }, {}),
    );

  const structuredEntries = Object.entries(initEntries).reduce(
    (a, [type, entries]) => {
      const entriesByYear = Object.entries(entries).reduce<string[]>(
        (acc, [year, e]) => {
          return [`### ${year}`, ...e.toReversed(), ...acc];
        },
        [],
      );
      a[type] = entriesByYear;
      return a;
    },
    HEADERS.reduce<Record<string, string[]>>((acc, curr) => {
      acc[curr.key] = [];
      return acc;
    }, {}),
  );

  return (
    <main className='changelog'>
      <div className={styles.header}>
        <h1>changelog</h1>
        <p>a running stream of events updated roughly monthly</p>
        <Filters />
      </div>
      {Object.entries(structuredEntries).map(([title, entry]) => (
        <FilteredContent
          entry={[...new Set(entry)].join('\n')}
          title={title}
          key={`filtered-${title}`}
        />
      ))}
      {changelogEntries.reverse().map((entry, i) => (
        <ChangelogEntry entry={entry} open={i === 0} key={entry.filePath} />
      ))}
    </main>
  );
}

export default Changelog;
