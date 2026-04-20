const fs = require('fs');

module.exports = {
    name: 'privacy',
    description: "set privacy",
    execute(Discord, client, message, args) {

        let rawdata = fs.readFileSync(`serverdata/${message.guild.id}/userdata/${message.author.id}.json`);
        let data = JSON.parse(rawdata);
        data.privacy = args;
        fs.writeFileSync(`serverdata/${message.guild.id}/userdata/${message.author.id}.json`, JSON.stringify(data));
        message.reply("Privacy updated!")

    }
}
