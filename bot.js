const { Client, GatewayIntentBits, ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers
  ]
});

// --- إعدادات البوت ---
const prefix = "!";
const lineImage = "رابط_صورة_الخط_هنا"; // ضع رابط صورة الخط التلقائي هنا
const staffRole = "آيدي_رتبة_الإدارة"; // آيدي رتبة الإدارة
const suggestChannel = "آيدي_روم_الاقتراحات"; // آيدي روم الاقتراحات

client.on('ready', () => {
  console.log(`Logged in as ${client.user.tag}!`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  // --- نظام الخط التلقائي ---
  // يمكنك تحديد رومات معينة هنا
  if (message.channel.id === "آيدي_روم_المنشورات") {
     message.channel.send({ files: [lineImage] });
  }

  // --- أمر الضريبة (Tax) ---
  if (message.content.startsWith(prefix + "tax")) {
    const args = message.content.split(" ");
    let amount = args[1];
    if (!amount) return message.reply("❌ | الرجاء كتابة المبلغ، مثال: `!tax 10000` ");
    
    // إزالة الحروف إذا كتب 10k
    amount = amount.replace(/k/gi, "000").replace(/m/gi, "000000");
    const tax = Math.floor(amount * (20 / 19) + 1); // حساب ضريبة برو بوت
    const wasat = Math.floor(amount * (20 / 19) * (20 / 19) + 1); // ضريبة الوسيط
    
    const taxEmbed = new EmbedBuilder()
      .setColor("#2b2d31")
      .setTitle("💰 | حساب الضريبة")
      .addFields(
        { name: "المبلغ الأصلي:", value: `**${amount}**`, inline: true },
        { name: "المبلغ مع الضريبة:", value: `**${tax}**`, inline: true },
        { name: "ضريبة الوسيط:", value: `**${wasat}**`, inline: false }
      );
    message.reply({ embeds: [taxEmbed] });
  }

  // --- أمر المساعدة (Help الأزرار) ---
  if (message.content === prefix + "help") {
    const helpEmbed = new EmbedBuilder()
      .setColor("#2b2d31")
      .setAuthor({ name: "قائمة أوامر البوت المساعدة", iconURL: client.user.displayAvatarURL() })
      .setDescription("يرجى اختيار القسم المراد من الأزرار أدناه")
      .setImage(lineImage);

    const row1 = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId('admin_btn').setLabel('سيستم').setStyle(ButtonStyle.Secondary).setEmoji('⚙️'),
      new ButtonBuilder().setCustomId('tax_btn').setLabel('ضريبة').setStyle(ButtonStyle.Secondary).setEmoji('💰'),
      new ButtonBuilder().setCustomId('auto_btn').setLabel('خط تلقائي').setStyle(ButtonStyle.Secondary).setEmoji('🤖'),
      new ButtonBuilder().setCustomId('suggest_btn').setLabel('اقتراحات').setStyle(ButtonStyle.Secondary).setEmoji('💡')
    );

    const row2 = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId('ticket_btn').setLabel('تكت').setStyle(ButtonStyle.Secondary).setEmoji('🎫'),
      new ButtonBuilder().setCustomId('protect_btn').setLabel('حماية').setStyle(ButtonStyle.Secondary).setEmoji('🛡️'),
      new ButtonBuilder().setCustomId('log_btn').setLabel('لوج').setStyle(ButtonStyle.Secondary).setEmoji('📜')
    );

    message.reply({ embeds: [helpEmbed], components: [row1, row2] });
  }
});

// --- تفاعل الأزرار ---
client.on('interactionCreate', async (interaction) => {
  if (!interaction.isButton()) return;

  if (interaction.customId === 'admin_btn') {
    await interaction.reply({ content: "🛠️ **أوامر الإدارة:**\n`!ban`, `!kick`, `!mute`, `!unmute`, `!clear`, `!lock`, `!unlock`", ephemeral: true });
  }

  if (interaction.customId === 'tax_btn') {
    await interaction.reply({ content: "💰 **طريقة حساب الضريبة:**\nاكتب `!tax [المبلغ]` وسيقوم البوت بحساب ضريبة برو بوت فوراً.", ephemeral: true });
  }

  if (interaction.customId === 'suggest_btn') {
    await interaction.reply({ content: "💡 **طريقة الاقتراح:**\nاكتب `!suggest [اقتراحك]` وسيتم إرساله لروم الاقتراحات للمراجعة.", ephemeral: true });
  }

  // أضف باقي الأزرار بنفس الطريقة هنا...
});

client.login(process.env.TOKEN);
