const fs = require('node:fs');
const path = require('node:path');
const { Events, AttachmentBuilder } = require('discord.js');

module.exports = {
  name: Events.InteractionCreate,
  async execute(interaction, client) {
    try {
      if (interaction.isChatInputCommand()) {
        const command = client.commands.get(interaction.commandName);
        if (!command) return;
        await command.execute(interaction, client);
        return;
      }

      if (interaction.isButton() && interaction.customId === 'ayesha_get_script') {
        const roleId = process.env.SCRIPT_ROLE_ID;
        const ownerId = process.env.OWNER_ID;
        const allowed = interaction.user.id === ownerId || (roleId && interaction.member?.roles?.cache?.has(roleId));
        if (!allowed) return interaction.reply({ content: 'You do not have the required script-access role.', ephemeral: true });

        const configured = process.env.SCRIPT_FILE || 'scripts/payload.lua';
        const filePath = path.resolve(configured);
        if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
          return interaction.reply({ content: 'The script file is missing. Ask an administrator to check SCRIPT_FILE.', ephemeral: true });
        }
        const file = new AttachmentBuilder(filePath, { name: path.basename(filePath) });
        return interaction.reply({ content: 'Here is your script.', files: [file], ephemeral: true });
      }
    } catch (error) {
      console.error('[INTERACTION] Failed:', error);
      const message = { content: 'Something went wrong while handling that interaction. Check the server logs.', ephemeral: true };
      if (interaction.deferred || interaction.replied) await interaction.followUp(message).catch(() => {});
      else await interaction.reply(message).catch(() => {});
    }
  }
};
