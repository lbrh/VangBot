const { PermissionsBitField} = require('discord.js');  
module.exports = {
    name: 'raidnight',
    description: "raidnight role",
    execute(Discord, client, message, args){
        
        var member = message.mentions.members.first();
        if(member != undefined){
            try{
                if(!message.member.permissions.has(PermissionsBitField.Flags.ManageMessages)){
                    message.channel.send("You do not have permission to use that command (need mannage messages permision)");
                    return;
                    }
                const role = message.guild.roles.cache.find(role => role.name === "Raid Night")
                member.roles.add(role).then((member) => {
                    message.channel.send("added Raid Night role to " + member.tag);
                })
            } catch (e) {
                message.channel.send(`${e} `);
            }  
        } else {
            const role = message.guild.roles.cache.find(role => role.name === "Raid Night")
                message.member.roles.add(role).then((member) => {
                    message.channel.send("added Raid Night role to " + `${member}`);
                })
        }
    }
}