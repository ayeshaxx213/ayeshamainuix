const { Events } = require('discord.js');

module.exports = {
  name: Events.ClientReady,
  once: true,
  async execute(readyClient) {
    console.log(`[DISCORD] Connected as ${readyClient.user.tag}`);
    const commands = [...readyClient.commands.values()].map(command => command.data.toJSON());
    try {
      const guildId = process.env.GUILD_ID;
      if (guildId) {
        const guild = await readyClient.guilds.fetch(guildId);
        await guild.commands.set(commands);
        console.log(`[COMMAND] Registered ${commands.length} guild commands in ${guildId}.`);
      } else {
        await readyClient.application.commands.set(commands);
        console.log(`[COMMAND] Registered ${commands.length} global commands (may take time to appear).`);
      }
    } catch (error) {
      console.error('[COMMAND] Registration failed:', error);
    }
  }
};
