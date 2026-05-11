const User = require("../models/User");

module.exports = {

    name: "daily",

    async execute(message) {

        let user = await User.findOne({
            userId: message.author.id
        });

        if (!user) {
            user = await User.create({
                userId: message.author.id
            });
        }

        const now = Date.now();

        if (
            user.dailyClaim &&
            now - user.dailyClaim < 86400000
        ) {

            return message.reply(
                "⏳ You already claimed daily reward"
            );
        }

        const reward = 500;

        user.coins += reward;

        user.dailyClaim = now;

        await user.save();

        message.reply(
`💰 You claimed ${reward} coins`
        );
    }
};