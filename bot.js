const { Client, GatewayIntentBits, ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder, REST, Routes, SlashCommandBuilder } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

// --- 1. تعريف أوامر السلاش ---
const commands = [
  new SlashCommandBuilder()
    .setName('help')
    .setDescription('عرض قائمة أوامر البوت المساعدة'),
].map(command => command.toJSON());

const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);

client.on('ready', async () => {
  try {
    console.log('جاري تسجيل أوامر السلاش...');
    await rest.put(
      Routes.applicationCommands(client.user.id),
      { body: commands },
    );
    console.log('تم تسجيل الأوامر بنجاح!');
  } catch (error) {
    console.error(error);
  }
});

// --- 2. الرد على أمر السلاش ---
client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'help') {
    const embed = new EmbedBuilder()
      .setColor("#2b2d31")
      .setTitle("قائمة أوامر البوت")
      .setDescription("اختر القسم الذي تريد استكشافه من الأزرار أدناه:")
      .addFields(
        { name: '🎶 Music', value: 'أوامر الأغاني والصوت', inline: true },
        { name: '💰 Premium', value: 'ميزات الاشتراك المدفوع', inline: true },
        { name: '⚙️ Utility', value: 'الأوامر العامة والخدمية', inline: true },
        { name: '📕 Admin', value: 'أوامر الإدارة والتحكم', inline: true }
      );

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId('music_btn').setLabel('Music').setStyle(ButtonStyle.Secondary).setEmoji('🎶'),
      new ButtonBuilder().setCustomId('premium_btn').setLabel('Premium').setStyle(ButtonStyle.Secondary).setEmoji('💰'),
      new ButtonBuilder().setCustomId('utility_btn').setLabel('Utility').setStyle(ButtonStyle.Secondary).setEmoji('⚙️'),
      new ButtonBuilder().setCustomId('admin_btn').setLabel('Admin').setStyle(ButtonStyle.Secondary).setEmoji('📕')
    );

    await interaction.reply({ embeds: [embed], components: [row] });
  }
});

// الرد على الأزرار (Buttons)
client.on('interactionCreate', async interaction => {
    if (!interaction.isButton()) return;
    
    // يمكنك إضافة الردود لكل زر هنا
    if (interaction.customId === 'admin_btn') {
        await interaction.reply({ content: "🛠️ أوامر الإدارة: `/ban`, `/kick`, `/clear`", ephemeral: true });
    }
});

client.login(process.env.TOKEN);
