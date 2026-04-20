const fs = require('fs');

module.exports = {
    name: 'ign',
    description: "set ign",
    execute(Discord, client, message, args) {
        const user = message.mentions.users.first();
        if(user == undefined){
        let rawdata = fs.readFileSync(`serverdata/${message.guild.id}/userdata/${message.author.id}.json`);
        let data = JSON.parse(rawdata);
        if(args === "Clear" || args === "clear" || args === "remove" || args === "Remove"){
            data.ign = "Unknown";
            }
        else{
            data.ign = args;
        }
     
        fs.writeFileSync(`serverdata/${message.guild.id}/userdata/${message.author.id}.json`, JSON.stringify(data));
        message.reply("IGN updated!")
        }
        else{
           
            let rawdata = fs.readFileSync(`serverdata/${message.guild.id}/userdata/${message.author.id}.json`);
            let data = JSON.parse(rawdata);
            if(data.privacy.toLowerCase() == "private"){
                message.channel.send(`<@${user}>`+ "'s profile is private")
            }else{
                message.channel.send(`<@${user}>`+ "'s IGN is " + data.ign)
            }
            
        }
     
    }
}
