export const HEADERS = [
  {
    key: 'read',
    marker: '### read',
  },
  {
    key: 'watched',
    marker: '### watched',
  },
  {
    key: 'listened',
    marker: '### listened',
  },
  {
    key: 'worked',
    marker: '### worked on',
  },
];
const ITEM_MARKER = '-';

const generateStructuredData = (content: string) => {
  if (!content) {
    return HEADERS.reduce<Record<string, string[]>>((a, c) => {
      a[c.key] = [];
      return a;
    }, {});
  }

  const lines = content.split('\n').filter((x) => !!x);

  return lines.reduce<Record<string, string[]>>((a, c) => {
    const header = HEADERS.find(({ marker }) => c.startsWith(marker));
    if (header) {
      a[header.key] = [];
      return a;
    }

    if (c.startsWith(ITEM_MARKER)) {
      const currentHeader = HEADERS.toReversed().find(({ key }) => a[key]);
      if (!currentHeader) {
        console.error('@--> something went wrong');
        return a;
      }
      a[currentHeader.key] = [...(a[currentHeader.key] || []), c];
    }

    return a;
  }, {});
};

export default generateStructuredData;
