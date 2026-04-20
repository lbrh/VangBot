module.exports = {
    name: 'kick',
    description: "kicks user",
    execute(Discord, client, message, args) {
        const { PermissionsBitField } = require('discord.js');      
        const reason = args.join(' ')  
        if(!message.member.permissions.has(PermissionsBitField.Flags.KickMembers)){
        message.channel.send("you do not have permission to use that command (need kick members permision)");
        return;
        }
        else if(message.member.permissions.has(PermissionsBitField.Flags.KickMembers)){
            
            var member = message.mentions.members.first();
        if(member != undefined){
        member.kick().catch(() => {message.channel.send("must include user's name")}).then((member) => {
            message.channel.send(`${member} has been kicked`);}).catch(() => {message.channel.send("Error (probably a bot permisions issue, try giving me kicking permisions)");
        });
        }
        else if (member === undefined){
        message.channel.send("must enter a valid user @");
        }
        else{
            message.channel.send("error");
        }
    }
    }

}