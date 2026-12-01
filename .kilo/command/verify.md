---
description: Verify the implementation before claiming completion
agent: code
---
Run the `verification-before-completion` skill: run `npm test` (and `npm run build` if UI or types changed), read the full output, check the exit code, and only then claim results. No completion claims without fresh verification evidence.
