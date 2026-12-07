const { SlashCommandBuilder } = require('discord.js');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const dataDir = path.resolve(process.env.DATA_DIR || 'data');
const storeFile = path.join(dataDir, 'hwid-bindings.json');

function readStore() {
  try { return JSON.parse(fs.readFileSync(storeFile, 'utf8')); }
  catch (error) { if (error.code === 'ENOENT') return {}; throw error; }
}
function writeStore(data) {
  fs.mkdirSync(dataDir, { recursive: true });
  const temp = `${storeFile}.tmp`;
  fs.writeFileSync(temp, JSON.stringify(data, null, 2), { mode: 0o600 });
  fs.renameSync(temp, storeFile);
}

module.exports = {
  data: new SlashCommandBuilder()
    .setName('bindhwid')
    .setDescription('Bind an HWID to your Discord account (only a SHA-256 hash is stored).')
    .addStringOption(option => option.setName('hwid').setDescription('Your HWID value').setRequired(true).setMaxLength(256)),
  async execute(interaction) {
    const roleId = process.env.SCRIPT_ROLE_ID;
    const ownerId = process.env.OWNER_ID;
    const allowed = interaction.user.id === ownerId || (roleId && interaction.member?.roles?.cache?.has(roleId));
    if (!allowed) return interaction.reply({ content: 'You do not have permission to bind an HWID.', ephemeral: true });

    const hwid = interaction.options.getString('hwid', true).trim();
    if (hwid.length < 8 || /\s/.test(hwid)) {
      return interaction.reply({ content: 'Enter an HWID between 8 and 256 characters, with no spaces.', ephemeral: true });
    }

    try {
      const store = readStore();
      store[interaction.user.id] = {
        sha256: crypto.createHash('sha256').update(hwid, 'utf8').digest('hex'),
        updatedAt: new Date().toISOString()
      };
      writeStore(store);
      return interaction.reply({ content: 'Your HWID hash has been saved. The original HWID is not stored.', ephemeral: true });
    } catch (error) {
      console.error('[HWID] Storage error:', error);
      return interaction.reply({ content: 'Could not save the HWID right now. Check server storage permissions.', ephemeral: true });
    }
  }
};
