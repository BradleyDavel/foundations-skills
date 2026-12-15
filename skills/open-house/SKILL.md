---
name: open-house
description: Set up, standardize, and improve open-source repositories with professional documentation, discoverability, security, branding, and community standards. Use when creating, preparing, auditing, or improving an open-source repository.
metadata:
  stack: foundations-stack
---

# Open House

Create open-source repositories that are easy to discover, understand, install, use, contribute to, and maintain.

Apply this skill to new and existing repositories regardless of language, framework, or technology stack.

## Principles

- Inspect the project before making changes.
- Preserve existing functionality, branding, and conventions.
- Prefer simplicity over unnecessary structure.
- Apply requirements only where relevant.
- Never fabricate features, links, badges, or claims.
- Never introduce empty files or placeholder content.
- Request approval before making disruptive changes.

## 1. Repository Fundamentals

- Use a lowercase, hyphen-separated repository name.
- Write a concise, descriptive GitHub About description.
- Add relevant GitHub Topics.
- Set the website or documentation URL when available.
- Include an appropriate open-source LICENSE.
- Preserve the existing license or ask before selecting or changing one.

## 2. README

Create a professional, consistent, and navigable README.

Use the following structure where applicable:

1. Project logo
2. Project title and tagline
3. Status and version badges
4. Problem and purpose
5. Key features
6. Installation
7. Quickstart
8. Contributing
9. Community and support
10. License

Requirements:

- Clearly communicate what the project does and why it exists.
- Make installation and quickstart instructions executable.
- Use accurate badges that reflect actual project status.
- Use consistent headings, spacing, and visual hierarchy.
- Link to supporting files instead of duplicating content.
- Write for humans first, search engines second.

## 3. Supporting Files

Create or maintain:

- `CONTRIBUTING.md` — contribution guidelines.
- `CODE_OF_CONDUCT.md` — community expectations.
- `SECURITY.md` — vulnerability reporting instructions.
- `CHANGELOG.md` — notable changes between releases.
- `.github/ISSUE_TEMPLATE/` — relevant issue templates.
- `.github/PULL_REQUEST_TEMPLATE.md` — PR expectations.
- `examples/` — minimal, runnable examples where applicable.

Keep each file specific to the project.
Do not introduce generic or redundant content.

## 4. Releases

- Maintain clearly versioned releases.
- Include meaningful release notes.
- Keep the changelog consistent with releases.
- Preserve the project's existing versioning convention.
- Never publish a release without authorization.

## 5. Discoverability

- Use relevant search terms naturally in the repository description, README, and GitHub Topics.
- Configure a branded GitHub social preview image.
- Keep package and container registry documentation synchronized with the repository README where applicable.
- Avoid keyword stuffing and misleading descriptions.

## 6. Community

- Recognize contributors using accurate attribution.
- Preserve existing contributor recognition.
- Enable GitHub Discussions as a community support channel when the repository permits it.
- Provide clear links to available community and support channels.

## 7. Branding

- Preserve the project's established visual identity.
- Use the project logo consistently across documentation and social previews.
- Maintain a clean, consistent README layout.
- Reuse existing brand assets instead of creating unnecessary variations.
- Do not invent a visual identity without approval.

## 8. Multilingual Documentation

- Use the primary README as the source of truth.
- Provide multilingual README support using the project's supported languages.
- Include accessible language navigation.
- Preserve technical accuracy, formatting, and links.
- Keep translated documentation synchronized.
- Do not introduce unsupported or unmaintained translations.

## 9. Repository Structure

- Follow established conventions for the project's stack.
- Organize source code, documentation, and examples logically.
- Keep the repository root clean.
- Avoid unnecessary nesting and abstraction.
- Do not restructure existing code without justification and approval.

## 10. Security and Protection

- Configure stack-appropriate dependency update automation.
- Enable secret scanning where supported.
- Configure protection for the default branch.
- Prevent accidental branch deletion and force pushes where appropriate.
- Preserve existing security controls.
- Do not enable unavailable paid features or introduce rules that break the existing contribution workflow.

## Execution

1. Inspect the repository and identify its technology stack.
2. Evaluate existing content and repository settings.
3. Identify missing, incomplete, or outdated requirements.
4. Apply the smallest set of relevant improvements.
5. Verify documentation, installation instructions, links, badges, translations, and repository settings.
6. Report changes, skipped requirements, and blockers.

Do not claim that a repository setting was configured unless the change has been verified.

## Definition of Done

The repository is discoverable, recognizable, understandable, installable, maintainable, secure, and contribution-friendly.

Every addition serves a practical purpose.

Do not add complexity for the sake of completeness.
