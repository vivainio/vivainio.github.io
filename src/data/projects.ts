export type Group = 'agent' | 'dev' | 'exp';

export interface Tool {
  group: Group;
  href: string;
  tag: string;
  name: string;
  description: string;
}

export const groups: { id: Group; title: string; blurb: string }[] = [
  { id: 'agent', title: 'Agent tooling', blurb: 'CLIs, skills and guardrails that help coding agents work with the stack around the code.' },
  { id: 'dev', title: 'Developer tools', blurb: 'Libraries and utilities for everyday development.' },
  { id: 'exp', title: 'Experiments', blurb: 'Half-serious side projects, languages and ideas.' },
];

export const tools: Tool[] = [
  { group: "agent", href: "https://github.com/vivainio/agent-skills", tag: "Skills library", name: "agent-skills", description: "A growing collection of Claude Code skills — packaged instructions for Jira, Jenkins, Bamboo, and more — so an agent ships with the same playbooks a human would use." },
  { group: "agent", href: "https://github.com/vivainio/zaira", tag: "Jira CLI", name: "zaira", description: "Query and update Jira tickets from the terminal — built so a coding agent can read ticket context and post status changes without leaving the shell." },
  { group: "agent", href: "https://github.com/vivainio/zenkins", tag: "Jenkins CLI", name: "zenkins", description: "List jobs, check builds, tail logs, and trigger runs on Jenkins — turns CI investigation into a few CLI calls an agent can run unattended." },
  { group: "agent", href: "https://github.com/vivainio/pampu", tag: "Bamboo CLI", name: "pampu", description: "A command-line client for Atlassian Bamboo — build status, logs, and deployments, for when clicking through the web UI is too slow." },
  { group: "agent", href: "https://github.com/vivainio/splank", tag: "Splunk CLI", name: "splank", description: "A query tool for Splunk that pulls production logs straight into the terminal during an investigation, agent-friendly by default." },
  { group: "agent", href: "https://github.com/vivainio/skillset", tag: "Skill manager", name: "skillset", description: "Install, remove, and update Claude Code skills and permissions across projects from a single skillset.yaml, instead of copy-pasting .claude folders." },
  { group: "agent", href: "https://github.com/vivainio/minne", tag: "Agent memory", name: "minne", description: "A persistent memory store for Claude Code — notes and context an agent can save and search across sessions instead of forgetting everything on exit." },
  { group: "agent", href: "https://github.com/vivainio/claudelator", tag: "Settings", name: "claudelator", description: "Applies preset bundles to Claude Code's settings.json — sandbox whitelists, permission sets — so a new project starts with sane guardrails." },
  { group: "agent", href: "https://github.com/vivainio/personal-project-manager", tag: "Project manager", name: "ppm", description: "Wraps gh with project-aware config: repos, local clones, open PRs, and ticket branches, all addressable by a short project name." },
  { group: "dev", href: "https://github.com/vivainio/RoughGrep", tag: "Search UI", name: "RoughGrep", description: "A fast, brutalist terminal UI on top of ripgrep — for when you need to search a codebase faster than an agent can." },
  { group: "agent", href: "https://github.com/vivainio/agentbubble", tag: "Sandboxing", name: "agentbubble", description: "Wraps coding agents in bubblewrap so they run with restricted filesystem and network access instead of full trust." },
  { group: "dev", href: "https://github.com/vivainio/dtolator", tag: "Codegen", name: "dtolator", description: "Converts OpenAPI schemas, JSON, and JSON Schema into typed code — TypeScript, Zod, Pydantic, C#, Rust Serde — so an agent generates one schema and gets every language's DTOs for free." },
  { group: "dev", href: "https://github.com/vivainio/markstate", tag: "Doc state", name: "markstate", description: "Tracks state in markdown front matter for generic document workflows — a small building block for spec-driven, multi-stage authoring." },
  { group: "dev", href: "https://github.com/vivainio/roto", tag: "AWS simulator", name: "roto", description: "A moto rewrite in Rust: a local AWS simulator with persistent SQLite and filesystem storage." },
  { group: "dev", href: "https://github.com/vivainio/rabbit-sim", tag: "Message broker", name: "rabbit-sim", description: "A single-binary, in-memory AMQP 0-9-1 broker, RabbitMQ-compatible, for local development — with optional SQLite persistence and a tiny web UI." },
  { group: "dev", href: "https://github.com/vivainio/sql-sage", tag: "SQL tooling", name: "sql-sage", description: "Parse, check, translate and review SQL for PostgreSQL, SQLite and Oracle with one shared AST. Rust, no dependencies." },
  { group: "dev", href: "https://github.com/vivainio/cfn-typed", tag: "CloudFormation", name: "cfn-typed", description: "Typed CloudFormation templates as plain Python dicts, with types generated on demand from the registry schemas." },
  { group: "dev", href: "https://github.com/vivainio/rustic-xslt", tag: "XSLT", name: "rustic-xslt", description: "A modern XSLT library and CLI for Rust." },
  { group: "dev", href: "https://github.com/vivainio/xmlstream", tag: "XML", name: "xmlstream", description: "Query gigabyte-sized XML files with XPath-like paths in constant memory." },
  { group: "dev", href: "https://github.com/vivainio/nspect", tag: ".NET", name: "nspect", description: "A C# project and solution analyzer: dependency graph, package and version conflicts, and a tree-sitter source scan. A Rust CLI." },
  { group: "dev", href: "https://github.com/vivainio/rsharpier", tag: "Formatter", name: "rsharpier", description: "A Rust port of the csharpier C# formatter." },
  { group: "dev", href: "https://github.com/vivainio/webolator", tag: "Docs", name: "webolator", description: "Zero-config markdown to website: a folder or a single file, with mermaid, syntax highlighting and single-file HTML output." },
  { group: "dev", href: "https://github.com/vivainio/wincred", tag: "Credentials", name: "wincred", description: "A CLI for the Windows Credential Manager, callable from WSL." },
  { group: "dev", href: "https://github.com/vivainio/cop-pilot", tag: "Agent delegation", name: "cop-pilot", description: "Delegate coding tasks to GitHub Copilot CLI agents via Herdr and collect the results asynchronously." },
  { group: "dev", href: "https://github.com/vivainio/zithub", tag: "GitHub", name: "zithub", description: "An AI-friendly wrapper around gh cli workflows such as releasing." },
  { group: "exp", href: "https://github.com/vivainio/nua", tag: "Language", name: "nua", description: "A light, indentation-based syntax for Lua and Luau, with a bidirectional Rust CLI." },
  { group: "exp", href: "https://github.com/vivainio/miniformat", tag: "Config format", name: "miniformat", description: "A tiny, strict config format with YAML syntax: any YAML parser can read it, numbers, booleans and null are typed like JSON, and everything else is a string. The loader is a single vendorable file." },
  { group: "exp", href: "https://github.com/vivainio/integraal", tag: "Runtime", name: "integraal", description: "A multi-tenant Luau script runtime for AWS Lambda and Fargate." },
  { group: "exp", href: "https://github.com/vivainio/itchy", tag: "Games", name: "itchy", description: "Typed Python game authoring that generates native Scratch .sb3 projects, checked with ty and tested in the Scratch VM." },
  { group: "exp", href: "https://github.com/vivainio/retro-specter", tag: "Code metrics", name: "retro-specter", description: "Walk merged PRs in git history and measure indentation-based complexity (C#, Python)." },
  { group: "exp", href: "https://github.com/vivainio/meemuttaja", tag: "Desktop app", name: "meemuttaja", description: "A desktop meme generator written in Rust with GPUI Kit." },
  { group: "exp", href: "https://github.com/vivainio/menyy", tag: "Launcher", name: "menyy", description: "A hotkey-driven nested menu backed by fzf and configured in TOML." },
  { group: "exp", href: "https://github.com/vivainio/nms", tag: "Reference", name: "nms", description: "A fast, browsable crafting, refining and cooking reference for No Man's Sky." },
];
