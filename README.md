# AYESHA MAIN — Render replacement project

This is a recreated deployment package based on the latest `src/index.js` and `payload.lua` available in the conversation's saved files. The original GitHub repository archive was not available, so this is a clean reconstruction, not a byte-for-byte copy of the repository.

## Render setup

- Runtime: Node
- Build command: `npm install`
- Start command: `npm start`
- Root directory: leave blank (the `package.json` is at the repository root)

Add these environment variables in Render:

- `DISCORD_TOKEN` — your Discord bot token (keep it secret)
- `OWNER_ID` — your Discord user ID
- `SCRIPT_ROLE_ID` — role allowed to receive the script
- `GUILD_ID` — optional; set to your Discord server ID for fast guild command registration
- `SCRIPT_FILE` — `scripts/payload.lua`
- `PORT` — Render supplies this automatically; do not hardcode it

## Included

- `src/index.js` — bot startup, command/event loading, HTTP health server startup
- `src/commands/bindhwid.js` — role-checked HWID binding; stores only a SHA-256 digest
- `src/commands/sendpanel.js` — administrator-only panel publisher
- `src/events/interactionCreate.js` — slash-command and script-button handling
- `server/hwid-server.js` — HTTP health endpoints required by startup
- `scripts/payload.lua` — latest saved payload file

## Notes

The JSON HWID store is local to the service filesystem. On hosts with ephemeral disks, data may be lost on redeploy/restart unless a persistent disk is mounted and `DATA_DIR` points to it. Never upload `.env` or put your bot token in source control.
