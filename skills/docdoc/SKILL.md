---
name: docdoc
description: This skill helps keep documentation clear simple to understand and should be used when writing documentation within any repos
metadata:
  stack: foundations-stack
---

# DocDoc

## How to write documentation

- When you explain something to me(answers, summaries, explanations of files or code), write 80% of the way to ASD-STE100 Simplified Technical English: one idea per sentence, short sentences, active voice, one word for one meaning. Keep product names, code names and domain terms as they are. Do not replace them with simpler words.

- When you draft or edit text for publication (articles, posts, introductions), do not use STE. Write in a natural voice with varied sentence length.

- If a topic involves networking, DNS or connections between multiple services, visualize it with a Mermaid graph in the Markdown. Any flow graph created should start or end with the User.

- Assume the reader is an experienced engineer. Do not include basic explanations, redundant examples, or routine commands that add little value. Focus on project-specific information. Only include commands that are required to deploy, configure, or operate this project. For example, include a Helm install command if it's needed, but skip generic lint and template commands unless they matter to this workflow. Commands should be used for speeding up a developers workflow or add functionality context.
