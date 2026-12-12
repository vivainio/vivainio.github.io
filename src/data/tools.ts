export interface Tool { href: string; tag: string; name: string; description: string }

export const tools: Tool[] = [
  {
    href: "https://github.com/vivainio/agent-skills",
    tag: "Skills library",
    name: "agent-skills",
    description: "A growing collection of Claude Code skills — packaged instructions for Jira, Jenkins, Bamboo, and more — so an agent ships with the same playbooks a human would use.",
  },
  {
    href: "https://github.com/vivainio/zaira",
    tag: "Jira CLI",
    name: "zaira",
    description: "Query and update Jira tickets from the terminal — built so a coding agent can read ticket context and post status changes without leaving the shell.",
  },
  {
    href: "https://github.com/vivainio/zenkins",
    tag: "Jenkins CLI",
    name: "zenkins",
    description: "List jobs, check builds, tail logs, and trigger runs on Jenkins — turns CI investigation into a few CLI calls an agent can run unattended.",
  },
  {
    href: "https://github.com/vivainio/pampu",
    tag: "Bamboo CLI",
    name: "pampu",
    description: "A command-line client for Atlassian Bamboo — build status, logs, and deployments, for when clicking through the web UI is too slow.",
  },
  {
    href: "https://github.com/vivainio/splank",
    tag: "Splunk CLI",
    name: "splank",
    description: "A query tool for Splunk that pulls production logs straight into the terminal during an investigation, agent-friendly by default.",
  },
  {
    href: "https://github.com/vivainio/skillset",
    tag: "Skill manager",
    name: "skillset",
    description: "Install, remove, and update Claude Code skills and permissions across projects from a single skillset.yaml, instead of copy-pasting .claude folders.",
  },
  {
    href: "https://github.com/vivainio/minne",
    tag: "Agent memory",
    name: "minne",
    description: "A persistent memory store for Claude Code — notes and context an agent can save and search across sessions instead of forgetting everything on exit.",
  },
  {
    href: "https://github.com/vivainio/claudelator",
    tag: "Settings",
    name: "claudelator",
    description: "Applies preset bundles to Claude Code's settings.json — sandbox whitelists, permission sets — so a new project starts with sane guardrails.",
  },
  {
    href: "https://github.com/vivainio/personal-project-manager",
    tag: "Project manager",
    name: "ppm",
    description: "Wraps gh with project-aware config: repos, local clones, open PRs, and ticket branches, all addressable by a short project name.",
  },
  {
    href: "https://github.com/vivainio/RoughGrep",
    tag: "Search UI",
    name: "RoughGrep",
    description: "A fast, brutalist terminal UI on top of ripgrep — for when you need to search a codebase faster than an agent can.",
  },
  {
    href: "https://github.com/vivainio/agentbubble",
    tag: "Sandboxing",
    name: "agentbubble",
    description: "Wraps coding agents in bubblewrap so they run with restricted filesystem and network access instead of full trust.",
  },
  {
    href: "https://github.com/vivainio/dtolator",
    tag: "Codegen",
    name: "dtolator",
    description: "Converts OpenAPI schemas, JSON, and JSON Schema into typed code — TypeScript, Zod, Pydantic, C#, Rust Serde — so an agent generates one schema and gets every language's DTOs for free.",
  },
  {
    href: "https://github.com/vivainio/markstate",
    tag: "Doc state",
    name: "markstate",
    description: "Tracks state in markdown front matter for generic document workflows — a small building block for spec-driven, multi-stage authoring.",
  },
];
