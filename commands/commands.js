const fs = require('fs');
module.exports = {
    name: 'help',
    description: "lists commands (hopefully)",
    execute(Discord, client, message, args) {
        let rawdata = fs.readFileSync(`serverdata/${message.guild.id}.json`);
        let data = JSON.parse(rawdata);
        message.channel.send(`${data.allowed}`);
    }

}