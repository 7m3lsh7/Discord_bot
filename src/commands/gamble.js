const User =
require("../models/User");

module.exports = {

    name: "gamble",

    async execute(message, args) {

        const bet =
            parseInt(args[0]);

        if (!bet)
            return;

        const user =
            await User.findOne({
                userId:
                message.author.id
            });

        if (user.coins < bet) {

            return message.reply(
                "Not enough coins"
            );
        }

        const win =
            Math.random() > 0.5;

        if (win) {

            user.coins += bet;

            message.reply(
`🎉 You won ${bet}`
            );

        } else {

            user.coins -= bet;

            message.reply(
`💀 You lost ${bet}`
            );
        }

        await user.save();
    }
};