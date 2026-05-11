const mongoose = require("mongoose");

const schema = new mongoose.Schema({

    name: String,

    price: Number,

    roleId: String
});

module.exports =
mongoose.model("ShopItem", schema);