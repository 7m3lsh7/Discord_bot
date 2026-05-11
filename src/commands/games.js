const GameSession = require("../models/GameSession");

module.exports = {
  name: "games",

  async execute(message) {
    const data = await GameSession.aggregate([
      {
        $group: {
          _id: "$game",
          total: { $sum: "$duration" }
        }
      },
      { $sort: { total: -1 } },
      { $limit: 10 }
    ]);

    let text = "🎮 Top Games:\n\n";

    data.forEach((g, i) => {
      text += `${i + 1}. ${g._id} - ${g.total} min\n`;
    });

    message.channel.send(text);
  }
};