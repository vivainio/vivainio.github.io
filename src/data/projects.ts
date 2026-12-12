export interface Project { href: string; label: string; title: string; description: string }

export const projects: Project[] = [
  {
    href: "https://vivainio.github.io/xml-avant-garde/",
    label: "01 / Guide",
    title: "XML Avant-Garde",
    description: "A hands-on return to XML: XSLT, XPath, XQuery, XSD, Schematron, and the real-world e-invoicing standards built on top.",
  },
  {
    href: "https://vivainio.github.io/raw-ai/",
    label: "02 / Notes",
    title: "Raw AI",
    description: "Short, candid notes on AI as it is actually used—agents, models, inference, RAG, and frameworks, without the press-release language.",
  },
  {
    href: "https://vivainio.github.io/sw-plumber-book/",
    label: "03 / Book",
    title: "Software Plumbers",
    description: "A deep look at the invisible machinery beneath software: build systems, dependency resolution, containers, debuggers, and observability.",
  },
  {
    href: "https://vivainio.github.io/articles/",
    label: "04 / Articles",
    title: "Ville’s Field Notes",
    description: "Practical notes on coding agents, terminal craft, building and shipping small systems, and infrastructure experiments that survived reality.",
  },
  {
    href: "/tools",
    label: "05 / Projects",
    title: "Tools & Projects",
    description: "Open-source CLIs and utilities, most of them built to make coding agents more capable at talking to Jira, Jenkins, Bamboo, and the rest of the stack.",
  },
];
