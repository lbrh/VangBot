module.exports = {
    name: 'unmute',
    description: "unmutes user",
    execute(Discord, client, message, args) {
        const { PermissionsBitField } = require('discord.js');  
        const reason = args.join(' ')
        if(!message.member.permissions.has(PermissionsBitField.Flags.ManageMessages)){
        message.channel.send("you do not have permission to use that command (need mannage messages permision)");
        return;
        }
        else if(message.member.permissions.has(PermissionsBitField.Flags.ManageMessages)){
        var member = message.mentions.members.first();
        guild = message.guild.id;
        const Muted = message.guild.roles.cache.find(role => role.name === "Muted");
        if(member != undefined){
        member.roles.remove(Muted).then((member) => {
            message.channel.send("User has been unmuted");}).catch(() => {message.channel.send("Error (probably a bot permisions issue, try giving me role adding/editing permisions if there isnt already a muted role and if there is, make sure it is spelled 'Muted' with capital M)");
        })
    
    }
    else if(member === undefined){
        message.channel.send("must enter a valid user @");
    }
    else{
        message.channel.send("Error")
    }
    }
    }
}