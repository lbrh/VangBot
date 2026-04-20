const fs = require('fs');

module.exports = {
    name: 'team',
    description: "set team",
    execute(Discord, client, message, args) {
        const valor = message.guild.roles.cache.find(role => role.name === "Valor");
        const mystic = message.guild.roles.cache.find(role => role.name === "Mystic");
        const instinct = message.guild.roles.cache.find(role => role.name === "Instinct");
        const user = message.mentions.users.first();
        if(user == undefined){
        let rawdata = fs.readFileSync(`serverdata/${message.guild.id}/userdata/${message.author.id}.json`);
        let data = JSON.parse(rawdata);
        fs.writeFileSync(`serverdata/${message.guild.id}/userdata/${message.author.id}.json`, JSON.stringify(data));
        if(!args == "Clear" || "clear" || "remove" || "Remove"){
            if(args == "Valor" || args == "valor" || args == "V" || args == "v"){
                message.guild.members.cache.get(message.author.id).roles.add(valor).catch((e) => console.log(e));
                data.team = "Valor";
            }
            else if(args == "Mystic" || args == "mystic" || args == "M" || args == "m"){
                message.guild.members.cache.get(message.author.id).roles.add(mystic).catch((e) => console.log(e));
                data.team = "Mystic";
            }
            else if(args == "Instinct" || args == "instinct" || args == "I" || args == "i"){
                message.guild.members.cache.get(message.author.id).roles.add(instinct).catch((e) => console.log(e));
                data.team = "Instinct";
            }
        } else if(args == "Clear" || args == "clear" || args == "remove" || args == "Remove"){
            data.team = "None";
            message.guild.members.cache.get(message.author.id).roles.remove(valor).catch((e) => message.guild.members.cache.get(message.author.id).roles.add(mystic).catch((e) =>  message.guild.members.cache.get(message.author.id).roles.add(instinct).catch((e) => console.log(e))));
        } else{
            message.channel.send("Error, not valid team name! Try again.")
            return;
        }
        fs.writeFileSync(`serverdata/${message.guild.id}/userdata/${message.author.id}.json`, JSON.stringify(data));
        message.reply("Team updated!")
        }
        else{
           console.log(user.id);
           
            let rawdata = fs.readFileSync(`serverdata/${message.guild.id}/userdata/${message.author.id}.json`);
            let data = JSON.parse(rawdata);
            if(data.privacy.toLowerCase() == "private"){
                message.channel.send(`<@${user}>`+ "'s profile is private")
            }else{
            message.channel.send(`<@${user}>` + "'s team is " + data.team)
            }
        }

      
        
    }
}
