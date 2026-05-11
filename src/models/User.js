const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

    userId: {
        type: String,
        required: true
    },

    xp: {
        type: Number,
        default: 0
    },

    level: {
        type: Number,
        default: 1
    },

    coins: {
        type: Number,
        default: 0
    },

    messages: {
        type: Number,
        default: 0
    },

    voiceMinutes: {
        type: Number,
        default: 0
    },

    gamesPlayed: {
        type: Number,
        default: 0
    },

    totalGameMinutes: {
        type: Number,
        default: 0
    },

    streak: {
        type: Number,
        default: 0
    },

    achievements: {
        type: [String],
        default: []
    },

    inventory: {
        type: [String],
        default: []
    },

    lastMessage: Date,

    dailyClaim: Date

}, {
    timestamps: true
});

module.exports =
mongoose.model("User", userSchema);