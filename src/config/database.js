const mongoose = require("mongoose");

module.exports = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected");
        console.log("URI:", process.env.MONGO_URI);
    } catch (err) {
        console.log(err);
        console.log("URI:", process.env.MONGO_URI);
    }
};