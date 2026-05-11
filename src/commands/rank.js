const User = require("../models/User");

module.exports = {

    name: "rank",

    async execute(message) {

        let user = await User.findOne({
            userId: message.author.id
        });

        if (!user) {
            return message.reply("No data yet");
        }

        const requiredXP =
            user.level * user.level * 150;

        message.reply({

            content:
    `🏆 Rank Profile

    👤 User: ${message.author.username}

    ⭐ Level: ${user.level}
    ⚡ XP: ${user.xp}/${requiredXP}

    💰 Coins: ${user.coins}

    💬 Messages: ${user.messages}

    🎤 Voice Minutes: ${user.voiceMinutes}

    🎮 Games Played: ${user.gamesPlayed}

    🏅 Achievements:
    ${user.achievements.join(", ") || "None"}
    `
            });

        }

    };