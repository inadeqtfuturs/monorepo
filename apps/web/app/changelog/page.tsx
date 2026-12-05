import { getChangelogEntries } from '@content';
import React from 'react';
import ChangelogEntry from './components/ChangelogEntry';
import FilteredContent from './components/FilteredContent';
import Filters from './components/Filters';
import styles from './index.module.css';
import generateStructuredData, {
  HEADERS,
} from './utils/generateStructuredData';

const mapCallback = (x: string, year?: string) =>
  `${x} - <span className="year-tag-${year}">${year}</span>`;

async function Changelog() {
  const changelogEntries = await getChangelogEntries();

  // get headings per year?

  const structuredEntries = changelogEntries
    .map((x) => ({
      content: generateStructuredData(x.content),
      year: x.frontmatter.title.split(' - ')[0],
      month: x.frontmatter.title.split(' - ')[1],
    }))
    .reduce<Record<string, string[]>>(
      (a, c) => {
        const { content, year } = c;
        const {
          read: initRead,
          watched: initWatched,
          listened: initListened,
          worked: initWorkedOn,
        } = content;
        const read = initRead?.map((x) => mapCallback(x, year)) || [];
        const watched = initWatched?.map((x) => mapCallback(x, year)) || [];
        const listened = initListened?.map((x) => mapCallback(x, year)) || [];
        const worked = initWorkedOn?.map((x) => mapCallback(x, year)) || [];

        a.read = [...(a.read || []), ...read];
        a.watched = [...(a.watched || []), ...watched];
        a.listened = [...(a.listened || []), ...listened];
        a.worked = [...(a.worked || []), ...worked];

        return a;
      },
      HEADERS.reduce<Record<string, string[]>>((acc, curr) => {
        acc[curr.key] = [];
        return acc;
      }, {}),
    );

  console.log('@--. structuredEntries', structuredEntries);

  return (
    <main className='changelog'>
      <div className={styles.header}>
        <h1>changelog</h1>
        <p>a running stream of events updated roughly monthly</p>
        <Filters />
      </div>
      {Object.entries(structuredEntries).map(([title, entry]) => (
        <FilteredContent
          entry={[...new Set(entry)].reverse().join('\n')}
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
