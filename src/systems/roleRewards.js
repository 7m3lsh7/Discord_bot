async function checkLevelRoles(member, level) {

    const rewards = {

        5: "ROLE_ID_HERE",

        10: "ROLE_ID_HERE",

        20: "ROLE_ID_HERE"
    };

    const roleId = rewards[level];

    if (!roleId) return;

    const role =
        member.guild.roles.cache.get(roleId);

    if (role) {

        await member.roles.add(role);
    }
}

module.exports = checkLevelRoles;