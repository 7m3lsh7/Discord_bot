const User = require("../models/User");

const voiceUsers = new Map();

module.exports = (client) => {

    client.on("voiceStateUpdate", async (oldState, newState) => {

        const userId = newState.id;

        // ================= JOIN VC =================
        if (!oldState.channelId && newState.channelId) {

            console.log(`${newState.member.user.tag} joined VC`);

            voiceUsers.set(userId, Date.now());
        }

        // ================= LEAVE VC =================
        if (oldState.channelId && !newState.channelId) {

            console.log(`${oldState.member.user.tag} left VC`);

            const joinTime = voiceUsers.get(userId);

            if (!joinTime) {
                console.log("No join time found");
                return;
            }

            const minutes = Math.floor(
                (Date.now() - joinTime) / 60000
            );

            console.log(`Minutes: ${minutes}`);

            let user = await User.findOne({ userId });

            if (!user) {
                user = await User.create({ userId });
            }

            // 🔥 Voice rewards
            user.voiceMinutes += minutes;

            user.xp += minutes * 10;

            user.coins += minutes * 5;

            // LEVEL SYSTEM
            const requiredXP =
                user.level * user.level * 150;

            if (user.xp >= requiredXP) {

                user.level += 1;

                user.xp = 0;

                if (oldState.guild.systemChannel) {

                    oldState.guild.systemChannel.send(
`🎉 <@${userId}> reached level ${user.level}`
                    );
                }
            }

            await user.save();

            voiceUsers.delete(userId);

            console.log(
`${userId} earned voice rewards`
            );
        }

    });

};