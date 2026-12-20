import { compile, run } from '@mdx-js/mdx';
import React from 'react';
import * as runtime from 'react/jsx-runtime';
import remarkGfm from 'remark-gfm';
import styles from './index.module.css';

async function FilteredContent({
  entry,
  title,
}: {
  entry: string;
  title: string;
}) {
  const compiled = await compile(entry, {
    remarkPlugins: [remarkGfm],
    outputFormat: 'function-body',
  });

  const { default: Content } = await run(compiled, {
    ...runtime,
  });

  return (
    <section
      hidden
      data-type={title}
      className={`mdx ${styles.filteredSection} ${title}-section hidden`}
    >
      <Content />
    </section>
  );
}

export default FilteredContent;
