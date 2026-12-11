#!/bin/sh
# Rebuilds every packaged copy of the guide from GUIDE.md and reference/.
# Run after editing either. Never edit the generated files by hand.
cd "$(dirname "$0")/.." || exit 1

DESC='Use before designing or building any user interface (web page, landing page, dashboard, form, component, app screen) or writing the text on one. Replaces default AI habits with choices taken from the subject, sets a standard the result must meet, bans invented content, and lists the writing patterns to cut.'
RAW='https://raw.githubusercontent.com/richyrach/antislop/main'

# The rule files for other tools cannot carry the reference folder with them,
# so the guide's pointer to reference/ is rewritten as full URLs.
guide_with_urls() {
  sed -e "s#\`reference/\\([a-z-]*\\.md\\)\`#\`$RAW/reference/\\1\`#g" \
      -e 's#^Longer reference files sit next to this one in .*#Longer reference files are online. Fetch the ones your task touches:#' GUIDE.md
}
header() { printf '<!-- Generated from GUIDE.md by scripts/sync-skill.sh. Source: https://github.com/richyrach/antislop -->\n\n'; }

# Agent skill (Claude Code, Codex, Cursor and others that load SKILL.md)
mkdir -p skills/antislop/reference
{ printf '%s\n' '---' 'name: antislop' "description: $DESC" '---' ''; cat GUIDE.md; } > skills/antislop/SKILL.md
cp reference/*.md skills/antislop/reference/

# Rule files for tools that read one instruction file
mkdir -p integrations/cursor integrations/windsurf integrations/copilot integrations/agents-md integrations/gemini integrations/cline
{ printf '%s\n' '---' "description: $DESC" 'globs:' 'alwaysApply: false' '---' ''; header; guide_with_urls; } > integrations/cursor/antislop.mdc
{ printf '%s\n' '---' 'trigger: model_decision' "description: $DESC" '---' ''; header; guide_with_urls; } > integrations/windsurf/antislop.md
{ header; guide_with_urls; } > integrations/copilot/copilot-instructions.md
{ header; guide_with_urls; } > integrations/agents-md/AGENTS.md
{ header; guide_with_urls; } > integrations/gemini/GEMINI.md
{ header; guide_with_urls; } > integrations/cline/antislop.md

echo "synced: skills/antislop, integrations/*"
