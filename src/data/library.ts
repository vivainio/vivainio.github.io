export interface Entry {
  href: string;
  label: string;
  title: string;
  description: string;
}

export const books: Entry[] = [
  {
    href: 'https://vivainio.github.io/xml-avant-garde/',
    label: 'Guide',
    title: 'XML Avant-Garde',
    description: 'A hands-on return to XML: XSLT, XPath, XQuery, XSD, Schematron, and the real-world e-invoicing standards built on top.',
  },
  {
    href: 'https://vivainio.github.io/sw-plumber-book/',
    label: 'Book',
    title: 'Software Plumbers',
    description: 'A deep look at the invisible machinery beneath software: build systems, dependency resolution, containers, debuggers, and observability.',
  },
];

export const writing: Entry[] = [
  {
    href: 'https://vivainio.github.io/raw-ai/',
    label: 'Notes',
    title: 'Raw AI',
    description: 'Short, candid notes on AI as it is actually used—agents, models, inference, RAG, and frameworks, without the press-release language.',
  },
  {
    href: 'https://vivainio.github.io/articles/',
    label: 'Articles',
    title: 'Ville’s Field Notes',
    description: 'Practical notes on coding agents, terminal craft, building and shipping small systems, and infrastructure experiments that survived reality.',
  },
];
