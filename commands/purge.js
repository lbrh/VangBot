

module.exports = {
    name: 'purge',
    description: "deletes messages",
    execute(Discord, client, message, args) {
        const { PermissionsBitField } = require('discord.js');
        
        if(!message.member.permissions.has(PermissionsBitField.Flags.ManageMessages)){
            message.channel.send("you do not have permission to use that command (need mannage messages permision)");
            return;
            }
        
           

            if(args <= 0){
                message.reply('must be greater then 0')
            }
            else{
            message.channel.messages.fetch({limit: args[0]}).then(messages =>{

                message.channel.bulkDelete(messages).catch((e) => console.log(e));
            
            })
        }
        if(message.guildId == "951928701052932106"){
            message.guild.channels.cache.get('951928703473041426').send(`${message.member} purged ${args} messages in channel ${message.channel}`);
            }
            console.log("purged %d messages in channel %d", args, message.channel);
        

    }

}