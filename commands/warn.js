module.exports = {
    name: 'warn',
    description: "warn",
    execute(Discord, client, message, args) {
        const reason = args.join(' ')
        const { PermissionsBitField, SystemChannelFlags } = require('discord.js');  
        if(!message.member.permissions.has(PermissionsBitField.Flags.ManageMessages)){
        message.channel.send("you do not have permission to use that command (need mannage messages permision)");
        return;
        }
        else if(message.member.permissions.has(PermissionsBitField.Flags.ManageMessages)){
        var member = message.mentions.members.first();
        guild = message.guild.id;
        const Warned1 = message.guild.roles.cache.find(role => role.name === "warning 1⚠️");
        const Warned2 = message.guild.roles.cache.find(role => role.name === "warning 2⚠️");
        const Warned3 = message.guild.roles.cache.find(role => role.name === "warning 3⚠️");
        if (typeof Warned1 === undefined || typeof Warned2 === undefined) {
            message.reply("Error: could not find one of or both 'Warned' roles")
                        return;
                        }
        if(member != undefined){
            if(message.mentions.members.first().roles.cache.some(role => role.name === 'warning 1⚠️') == true){
                message.mentions.members.first().roles.add(Warned2).then((member) => {
                    message.channel.send("User has been warned (second warning)");}).catch(() => {message.channel.send("Error (probably a bot permisions issue, try giving me role adding/editing permisions if there isnt already a muted role and if there is, make sure it is spelled 'Warned1' with capital W and a 'Warned2')");
                })
                message.mentions.members.first().roles.remove(Warned1)
            }
            else if(message.mentions.members.first().roles.cache.some(role => role.name === 'warning 2⚠️') == true){
             message.mentions.members.first().roles.add(Warned3).then((member) => {
                    message.channel.send("User has been warned (third warning)");}).catch(() => {message.channel.send("Error (probably a bot permisions issue, try giving me role adding/editing permisions if there isnt already a muted role and if there is, make sure it is spelled 'Warned1' with capital W and a 'Warned2')");
                })
                message.mentions.members.first().roles.remove(Warned2)
            }
            else if(message.mentions.members.first().roles.cache.some(role => role.name === 'warning 3⚠️') == true){
             
                    message.channel.send("Theres no more warnings");
            }
            else if (message.mentions.members.first().roles.cache.some(role => role.name === 'warning 1⚠️') !=true && message.mentions.members.first().roles.cache.some(role => role.name === 'warning 2⚠️') != true){
               message.mentions.members.first().roles.add(Warned1).then((member) => {
                    message.channel.send("User has been warned (first warning)");}).catch(() => {message.channel.send("Error (probably a bot permisions issue, try giving me role adding/editing permisions if there isnt already a muted role and if there is, make sure it is spelled 'Warned1' with capital W and a 'Warned2')");
                })
            }
            

      
    }
    }
    else if(member === undefined){
        message.channel.send("must enter a valid user @");
    }
    }
  
    }
    
