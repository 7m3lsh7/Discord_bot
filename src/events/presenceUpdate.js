const GameSession = require("../models/GameSession");

const activeSessions = new Map();

module.exports = (client) => {
  client.on("presenceUpdate", async (oldPresence, newPresence) => {
    if (!newPresence?.userId) return;

    const userId = newPresence.userId;

    const activity = newPresence.activities.find(
      (a) => a.type === 0
    );

    const gameName = activity?.name;

    // USER STARTED GAME
    if (gameName && !activeSessions.has(userId)) {
      activeSessions.set(userId, {
        game: gameName,
        start: Date.now()
      });
    }

    // USER STOPPED GAME
    if (!gameName && activeSessions.has(userId)) {
      const session = activeSessions.get(userId);

      const duration = Date.now() - session.start;

      await GameSession.create({
        userId,
        game: session.game,
        startTime: session.start,
        endTime: Date.now(),
        duration: Math.floor(duration / 60000)
      });

      activeSessions.delete(userId);
    }
  });
};