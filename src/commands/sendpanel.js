const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('sendpanel')
    .setDescription('Post the AYESHA MAIN script panel in this channel.'),
  async execute(interaction) {
    const ownerId = process.env.OWNER_ID;
    const isAdmin = interaction.user.id === ownerId || interaction.memberPermissions?.has('Administrator');
    if (!isAdmin) return interaction.reply({ content: 'Administrator access is required.', ephemeral: true });

    const embed = new EmbedBuilder()
      .setColor(0xE8A6C1)
      .setTitle('AYESHA MAIN')
      .setDescription('Use the button below to request the currently configured script file. Access is checked by role.')
      .setFooter({ text: 'AYESHA MAIN • Script Panel' });
    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId('ayesha_get_script').setLabel('Get Script').setStyle(ButtonStyle.Primary)
    );
    await interaction.channel.send({ embeds: [embed], components: [row] });
    await interaction.reply({ content: 'Script panel posted.', ephemeral: true });
  }
};
