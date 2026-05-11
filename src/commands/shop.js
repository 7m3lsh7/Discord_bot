const ShopItem =
require("../models/ShopItem");

module.exports = {

    name: "shop",

    async execute(message) {

        const items =
            await ShopItem.find();

        let text = "🛒 Shop\n\n";

        items.forEach(item => {

            text +=
`${item.name}
💰 ${item.price} coins

`;
        });

        message.reply(text);
    }
};