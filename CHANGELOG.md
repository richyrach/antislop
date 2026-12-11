# Changelog

## 0.2.0

- **Claude Code plugin.** `/plugin marketplace add richyrach/antislop`, then `/plugin install antislop@antislop`.
- **Rule files for other tools** in `integrations/`: Cursor, Windsurf, GitHub Copilot, Gemini CLI, Cline, and `AGENTS.md`. Generated from the guide, with links to the reference files.
- **A checker you can run.** `npx github:richyrach/antislop check <files or folders>` lists the marks it finds. `--max <n>` fails when a page has more than n. `--rules` lists them all. It now reads JSX `className` too.
- **A GitHub Action** that runs the checker in CI.
- **The test now covers three models:** Claude Haiku, Sonnet and Opus.
- A share image for links to the repo and the site.

## 0.1.0

- First release: `GUIDE.md`, five reference files, the agent skill, the field guide site, and a test on Claude Sonnet.
