const axios = require("axios");

module.exports = (client) => {
  client.on("messageCreate", async (message) => {
    if (message.author.bot) return;

    // NPC chance (random interaction)
    if (Math.random() > 0.97) {
      const prompt = `
You are a funny Discord NPC.
You roast users lightly and respond casually.
User said: ${message.content}
Reply in 1 short sentence.
`;

      try {
        const res = await axios.post(
          "https://api.openai.com/v1/chat/completions",
          {
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }]
          },
          {
            headers: {
              Authorization: `Bearer YOUR_OPENAI_KEY`
            }
          }
        );

        const reply = res.data.choices[0].message.content;

        message.reply(reply);
      } catch (err) {
        console.log("AI error:", err.message);
      }
    }
  });
};