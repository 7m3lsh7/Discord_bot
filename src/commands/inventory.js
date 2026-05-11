const User =
require("../models/User");

module.exports = {

    name: "inventory",

    async execute(message) {

        const user =
            await User.findOne({
                userId:
                message.author.id
            });

        if (!user)
            return;

        message.reply({

            content:
`🎒 Inventory

${user.inventory.join("\n") || "Empty"}
`
        });
    }
};