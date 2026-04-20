const { PermissionsBitField} = require('discord.js');  
module.exports = {
    name: 'raids',
    description: "raids",
    execute(Discord, client, message, args){
        
        var member = message.mentions.members.first();
        if(member != undefined){
            try{
                if(!message.member.permissions.has(PermissionsBitField.Flags.ManageMessages)){
                    message.channel.send("You do not have permission to use that command (need mannage messages permision)");
                    return;
                    }
                const role = message.guild.roles.cache.find(role => role.name === "Raids")
                member.roles.add(role).then((member) => {
                    message.channel.send("added Raids role to " + member.tag);
                })
            } catch (e) {
                message.channel.send(`${e} `);
            }  
        } else {
            const role = message.guild.roles.cache.find(role => role.name === "Raids")
                message.member.roles.add(role).then((member) => {
                    message.channel.send("added Raids role to " + `${member}`);
                })
        }
    }
}