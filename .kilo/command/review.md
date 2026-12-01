---
description: Review the working tree against the original instructions
agent: code
---
Run the `requesting-code-review` skill on the working tree: re-read the original user instructions, read every changed file fully, report issues by severity (Critical/Important/Minor), fix Critical and Important issues immediately, then re-verify with `npm test` before claiming done. No git.
