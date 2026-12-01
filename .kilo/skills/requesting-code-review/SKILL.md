---
name: requesting-code-review
description: Use when implementation of the asked change is complete, before claiming done - reviews the changed files against the original instructions and flags issues by severity
---

# Requesting Code Review (Working Tree)

Review the change before it cascades. This project uses **no git** — the reviewer reads the files on disk. Never run git commands.

**Core principle:** Review after implementing, every time — including "simple" changes.

## When to Request Review

**Required:** after implementation exists — run `verification-before-completion` first, then this review (see the verify-review rule).

**Never** during brainstorming, clarifying questions, design, or planning — and never before the change exists in files.

## How to Review

1. **Re-read the original user instructions** (and the spec/plan if they exist).
2. **List the files changed** for this task.
3. **Read every changed file fully** — not just the edited lines.
4. **Check against requirements:**
   - Does the implementation match what was asked (and the spec/plan)?
   - Is all asked-for functionality present? Is anything present that was NOT asked for? (Extra = remove, per the stay-on-topic rule.)
   - Error handling, edge cases, and types correct?
   - Do tests (if any) verify real behavior?
5. **Report by severity** (format below), then fix Critical and Important issues immediately and re-verify (`npm test`) before claiming done.

## Output Format

### Strengths
[Specific, with file references]

### Issues

#### Critical (Must Fix)
[Bugs, broken functionality, data loss risks]

#### Important (Should Fix)
[Missing behavior, poor error handling, test gaps]

#### Minor (Note for the user)
[Polish, style]

For each issue: file:line, what's wrong, why it matters, how to fix (if not obvious).

### Assessment
Ready? [Yes | No | With fixes] — one-sentence reasoning.

## Red Flags

**Never:**
- Skip review because "it's simple"
- Ignore Critical issues
- Proceed with unfixed Important issues
- Give feedback on code you didn't actually read
- Run git (forbidden in this project)
