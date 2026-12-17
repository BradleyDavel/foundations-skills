<p align="center">
  <img src="docs/assets/foundations-brick.webp" width="148" alt="Foundations">
</p>

<h1 align="center">FOUNDATIONS · Skills</h1>

<p align="center">Agent skills for practical software and platform engineering.</p>

<p align="center">
  <a href="https://agentskills.io"><img src="https://img.shields.io/badge/Agent-Skills-cc3333?style=flat-square" alt="Agent Skills"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="MIT license"></a>
  <a href="#skills"><img src="https://img.shields.io/badge/Skills-13-blue?style=flat-square" alt="13 skills"></a>
</p>

<p align="center">
  <strong>English</strong> &nbsp;·&nbsp; <a href="docs/README.es.md">Español</a> &nbsp;·&nbsp; <a href="docs/README.fr.md">Français</a> &nbsp;·&nbsp; <a href="docs/README.pt-BR.md">Português (Brasil)</a> &nbsp;·&nbsp; <a href="docs/README.zh-CN.md">简体中文</a>
</p>

<p align="center">
  <a href="#install-the-stack">Install the stack</a> &nbsp;·&nbsp; <a href="#skills">Skills</a> &nbsp;·&nbsp; <a href="#contributing">Contributing</a>
</p>

## Install the stack

Give this instruction to your coding agent, or run the command in a terminal. Node.js 22.20 or later and npm are required. The installer discovers the available skills and configures the selected agents. Select global scope to use them across projects. Review the skills and installer before running them.

> Install all Foundations skills from https://github.com/BradleyDavel/foundations-skills using the command below. Select my current agent and global scope, verify the installed skills, and report any conflicts without overwriting unrelated skills.

```bash
npx skills add BradleyDavel/foundations-skills --skill '*' --global
```

[Skills CLI](https://github.com/vercel-labs/skills) · Claude Code · Codex · OpenCode · Cursor

## Skills

Each skill has its own directory and follows the Agent Skills format. Skills are instructions, not permission to change production systems.

| Skill | Purpose |
|---|---|
| [ceiling-breaker](skills/ceiling-breaker/SKILL.md) | Challenge performance limits with measurable evidence. |
| [chart-craft](skills/chart-craft/SKILL.md) | Create and maintain Helm charts using the Foundations golden path. |
| [cleantg](skills/cleantg/SKILL.md) | Keep Terragrunt changes clean, scoped and reliable. |
| [comments-aside](skills/comments-aside/SKILL.md) | Replace redundant comments with clear code and constraints. |
| [crime-scene](skills/crime-scene/SKILL.md) | Investigate failures and security incidents using evidence. |
| [docdoc](skills/docdoc/SKILL.md) | Write clear, concise engineering documentation. |
| [docksmith](skills/docksmith/SKILL.md) | Optimize Docker builds for speed, size and security. |
| [fusion-ha](skills/fusion-ha/SKILL.md) | Combine the strongest parts of viable implementations. |
| [jira-jockey](skills/jira-jockey/SKILL.md) | Create concise, actionable tickets and pull requests. |
| [lowkey](skills/lowkey/SKILL.md) | Prevent overengineering and unnecessary scope expansion. |
| [open-house](skills/open-house/SKILL.md) | Prepare and improve open-source repositories with practical standards. |
| [regen-anything](skills/regen-anything/SKILL.md) | Investigate software, build CLI interfaces, and verify Rust migrations with bundled implementations. |
| [white-label](skills/white-label/SKILL.md) | Build portable, reusable platform components. |

## Contributing

See the contribution guide and MIT license.

[CONTRIBUTING.md](CONTRIBUTING.md) · [LICENSE](LICENSE) · [Issues](https://github.com/BradleyDavel/foundations-skills/issues)
