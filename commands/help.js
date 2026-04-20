const fs = require('fs');
module.exports = {
    name: 'help',
    description: "lists commands (hopefully)",
    execute(Discord, client, message, args) {
        let rawdata = fs.readFileSync(`serverdata/${message.guild.id}/${message.guild.id}.json`);
        let data = JSON.parse(rawdata);
        message.channel.send(`Hello, I am Vangbot, made by <@364380035915972610>, and been alive since <t:1568836876:R>. If theres any questions you have about anything with this bot feel free to ping Vang or join the support server, https://discord.gg/ntgxsVs5nU. The prefix for this bot is -v and currently slash commands are starting to be supported. Listed below is a list of commands allowed in this server.\n\n${data.allowed}`)
    }

}