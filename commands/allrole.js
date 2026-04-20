module.exports = {
    name: 'allrole',
    description: "gives all users a role/roles",
    execute(Discord, client, message, args) {
        let role1 = message.member.guild.roles.cache.find(role => role.name === '————————————————1');
        let role2 = message.member.guild.roles.cache.find(role => role.name === '————————————————2');
        let role3 = message.member.guild.roles.cache.find(role => role.name === '————————————————3');
        const guild = client.guilds.cache.get('1051954165850591232');
        guild.members.fetch().then(members =>
            {
                  // Loop through every members
                members.forEach(member =>
                {
                    member.roles.add(role1).catch((e) => console.log(e))
                    member.roles.add(role2).catch((e) => console.log(e))
                    member.roles.add(role3).catch((e) => console.log(e))
                    
                });
            });
            message.channel.send(`done`);
    }

}