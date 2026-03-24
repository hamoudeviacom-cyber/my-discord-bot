const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent]
});

let users = {};

client.on('messageCreate', (message) => {
  if (message.author.bot) return;

  const userId = message.author.id;

  if (message.content === "!start") {
    users[userId] = { progress: 0 };

    message.reply(`🎮 Quest Started!
🔗 https://fbs.ms/yourlink
📊 Progress: 0/5`);
  }

  if (message.content === "!done") {
    if (!users[userId]) {
      return message.reply("❌ اكتب !start أول");
    }

    users[userId].progress++;

    if (users[userId].progress >= 5) {
      delete users[userId];
      message.reply("🎁 خلصت! مكافأة: 200 Orbs");
    } else {
      message.reply(`📊 Progress: ${users[userId].progress}/5`);
    }
  }
});

client.login(process.env.TOKEN);
