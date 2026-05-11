const User = require("../models/User");

module.exports = {

    name: "leaderboard",

    async execute(message) {

        const users = await User.find()
            .sort({ level: -1, xp: -1 })
            .limit(10);

        let text = "🏆 Top Players\n\n";

        users.forEach((u, i) => {

            text +=
`${i + 1}. <@${u.userId}>
Level: ${u.level}
XP: ${u.xp}

`;
        });

        message.channel.send(text);
    }
};