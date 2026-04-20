module.exports = {
    name: 'ban',
    description: "bans user",
    execute(Discord, client, message, args) {
        const { PermissionsBitField } = require('discord.js');
        const reason = args.join(' ')
        if(!message.member.permissions.has(PermissionsBitField.Flags.BanMembers)){
        message.channel.send("you do not have permission to use that command (need ban members permision)");
        return;
        }
        else if(message.member.permissions.has(PermissionsBitField.Flags.BanMembers)){
        var member = message.mentions.members.first();
        if(member != undefined){
        member.ban().then((member) => {
            message.channel.send(`${member} has been banned`);}).catch(() => {message.channel.send("Error (probably a bot permisions issue, try giving me banning permisions)");
        });
    }
        else
        message.channel.send("must enter a valid user @");
    }
    }
}