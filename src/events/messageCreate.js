const User = require("../models/User");

module.exports = (client) => {

  client.on("messageCreate", async (message) => {

    if (message.author.bot) return;

    console.log("MESSAGE RECEIVED:", message.content);

    const prefix = "!";

    // ================= COMMANDS =================
    if (message.content.startsWith(prefix)) {

      const args = message.content
        .slice(prefix.length)
        .trim()
        .split(/ +/);

      const cmdName = args.shift().toLowerCase();

      const command = client.commands.get(cmdName);

      console.log("CMD:", cmdName, command ? "FOUND" : "NOT FOUND");

      if (!command) return;

      try {
        await command.execute(message, args);
      } catch (err) {
        console.log(err);
        message.reply("❌ Command error");
      }

      return;
    }

    // ================= XP SYSTEM =================
    let user = await User.findOne({ userId: message.author.id });

    if (!user) {
      user = await User.create({ userId: message.author.id });
    }

    const now = Date.now();
    const cooldown = 10000;

    if (user.lastMessage && now - user.lastMessage < cooldown) return;

    const xpGain = Math.floor(Math.random() * 10) + 10;

    user.xp += xpGain;
    user.messages += 1;
    user.coins += 5;

    const requiredXP = user.level * user.level * 120;

    if (user.xp >= requiredXP) {
      user.level += 1;
      user.xp = 0;

      message.channel.send(
        `🎉 ${message.author} leveled up to **${user.level}**`
      );
    }

    user.lastMessage = now;

    await user.save();
  });

};