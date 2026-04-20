const { MessageEmbed } = require("discord.js");

module.exports = {
    name: 'avatar',
    description: "avatar pfp",
    execute(Discord, client, message, args) {
        const user = message.mentions.users.first();
        if(user != undefined){
        const pfp = user.avatarURL({ dynamic:true });
        message.channel.send(pfp);
        }
        else {
        message.channel.send("must enter a valid user @");
        }
    }
}