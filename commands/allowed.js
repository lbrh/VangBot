const fs = require('fs');
module.exports = {
    name: 'allowed',
    description: "allowed commands",
    execute(Discord, client, message, args) {
        let rawdata = fs.readFileSync(`serverdata/${message.guild.id}/${message.guild.id}.json`);
        let data = JSON.parse(rawdata); 
        message.channel.send(data.allowed);
     }
     

}
