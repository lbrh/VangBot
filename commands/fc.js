const fs = require('fs');

module.exports = {
    name: 'fc',
    description: "set fc",
    execute(Discord, client, message, args) {
        const user = message.mentions.users.first();
        if(user == undefined){
        let rawdata = fs.readFileSync(`serverdata/${message.guild.id}/userdata/${message.author.id}.json`);
        let data = JSON.parse(rawdata);
        if(args === "Clear" || args === "clear" || args === "remove" || args === "Remove"){
            data.fc = "Unknown";
            }
        else{
            data.fc = args;
        }
        
        fs.writeFileSync(`serverdata/${message.guild.id}/userdata/${message.author.id}.json`, JSON.stringify(data));
        message.reply("FC updated!")
        }
        else{
           
            let rawdata = fs.readFileSync(`userdata/${user.id}.json`);
            let data = JSON.parse(rawdata);
            if(data.privacy.toLowerCase() == "private"){
                message.channel.send(`<@${user}>`+ "'s profile is private")
            }else{
                message.channel.send(`<@${user}>` + "'s friend code is " + data.fc)
            }
          
        }
     
    }
}
