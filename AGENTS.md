# AGENTS.md

## Playbook skills

Skills: `.cursor/skills/playbook/` (**website only**).
Rules: `.cursor/rules/website.mdc` → `playbook/rules/website/`.
Do not apply financial-professional skills on this site.
Do not clone A & K Financial Consultants.

How to use the pack: `.cursor/skills/playbook/INTEGRATE.md`.

Update the submodule after playbook changes:

```bash
cd .cursor/skills/playbook && git pull origin main && cd ../../..
git add .cursor/skills/playbook
```

> Public repo: no `.gitmodules` here on purpose. The playbook is private, so a committed submodule would break public clones. Internal maintainers clone `vinutha-vedicherla/akworks-playbook` into `.cursor/skills/playbook/` locally and do not commit it. Nothing private goes in this repo.

## Project Context

Public repo (MIT): install files only — manifests and configs for using A&K Works tools in ChatGPT, Claude, Cursor, Gemini CLI, VS Code and Windsurf (MCP). No server code, no keys. Keep it that way.
