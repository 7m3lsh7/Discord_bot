const { Rank } = require("canvacord");

async function createRankCard(userData, member) {

    const requiredXP =
        userData.level * userData.level * 150;

    const rank = new Rank()
        .setAvatar(member.user.displayAvatarURL({
            extension: "png"
        }))
        .setCurrentXP(userData.xp)
        .setRequiredXP(requiredXP)
        .setLevel(userData.level)
        .setUsername(member.user.username)
        .setRank(1);

    return await rank.build();
}

module.exports = createRankCard;