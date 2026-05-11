const User =
require("../models/User");

const ShopItem =
require("../models/ShopItem");

module.exports = {

    name: "buy",

    async execute(message, args) {

        const itemName = args.join(" ");

        const item =
            await ShopItem.findOne({
                name: itemName
            });

        if (!item)
            return message.reply(
                "Item not found"
            );

        const user =
            await User.findOne({
                userId:
                message.author.id
            });

        if (user.coins < item.price) {

            return message.reply(
                "Not enough coins"
            );
        }

        user.coins -= item.price;

        user.inventory.push(item.name);

        await user.save();

        // AUTO ROLE
        if (item.roleId) {

            const role =
                message.guild.roles.cache.get(
                    item.roleId
                );

            if (role) {

                await message.member.roles.add(role);
            }
        }

        message.reply(
`✅ Bought ${item.name}`
        );
    }
};