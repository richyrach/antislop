# Rule files for each tool

Each file here is the full guide, set up for one tool. Copy it to the path in the table and the tool will read it. Links to the reference files point at this repository, so the agent can fetch them when it needs them.

| Tool | File | Copy it to |
| --- | --- | --- |
| Cursor | [cursor/antislop.mdc](cursor/antislop.mdc) | `.cursor/rules/antislop.mdc` |
| Windsurf | [windsurf/antislop.md](windsurf/antislop.md) | `.windsurf/rules/antislop.md` |
| GitHub Copilot | [copilot/copilot-instructions.md](copilot/copilot-instructions.md) | `.github/copilot-instructions.md` |
| Codex, and other tools that read `AGENTS.md` | [agents-md/AGENTS.md](agents-md/AGENTS.md) | `AGENTS.md` |
| Gemini CLI | [gemini/GEMINI.md](gemini/GEMINI.md) | `GEMINI.md` |
| Cline | [cline/antislop.md](cline/antislop.md) | `.clinerules/antislop.md` |

If the project already has one of these files, do not overwrite it. Add a line to it instead:

```
Before any UI work, read https://raw.githubusercontent.com/richyrach/antislop/main/GUIDE.md and follow it.
```

For one file, from your project's root:

```bash
mkdir -p .cursor/rules && curl -fsSL https://raw.githubusercontent.com/richyrach/antislop/main/integrations/cursor/antislop.mdc -o .cursor/rules/antislop.mdc
```

These files are generated from `GUIDE.md` by `scripts/sync-skill.sh`. Edit the guide, not these.
