const User = require("../models/User");

module.exports = {
  name: "profile",

  async execute(message) {

    const user = await User.findOne({
      userId: message.author.id
    });

    if (!user) {
      return message.reply("❌ No data found yet");
    }

    message.reply({
      content: `📊 **Profile**
Level: ${user.level}
XP: ${user.xp}
Coins: ${user.coins}
Messages: ${user.messages}`
    });
  }
};