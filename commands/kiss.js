const {
    EmbedBuilder
  } = require('discord.js');
module.exports = {
    name: 'kiss',
    description: "kisses a user",
    execute(Discord, client, message, args) {
        var mentioned = message.mentions.members.first(); 
        var sender = message.member
        function between(min, max) {
            return Math.floor(
                Math.random() * (max - min) + min
            )
        }
        function image(image){
        const pogchamp = between(0, 5);
        if (pogchamp == 0) {
            return image = 'https://c.tenor.com/3JRpopo1yYkAAAAC/kiss-cats.gif';
        } else if (pogchamp == 1) {
            return image = 'https://c.tenor.com/jmzmAV5Ein8AAAAS/kiss-love-you.gif';
        } else if (pogchamp == 2) {
            return image = 'https://c.tenor.com/7zr-s5orvPAAAAAC/lets-do-this.gif';
        } else if (pogchamp == 3) {
            return image = 'https://c.tenor.com/_NpFtUarex8AAAAC/mickey-mouse-minnie-mouse.gif';
        } else if (pogchamp == 4) {
            return image = 'https://c.tenor.com/sx0mJIjy61gAAAAC/milk-and-mocha-bear-couple.gif';
        } 
    }
    const Image = image(image)

    
      const exampleEmbed = new EmbedBuilder()
      .setColor(0x0099FF)
      .setTitle(`smoochies`)
      .setDescription(`${message.author} has kissed ${mentioned}`)
      .setImage(`${Image}`)
      .setFooter({ text: 'Powered by Vangbot', iconURL: 'https://media.discordapp.net/attachments/1040749438529970186/1082662689001717860/vang.png?width=1528&height=1146' })
      .setTimestamp();


       if(mentioned != undefined){
        message.channel.send({
            embeds: [exampleEmbed]
          }).catch(() => {message.channel.send("Error, dm vang")})
    }
    else if(mentioned === undefined){
         message.channel.send("must mention a valid user!")
    }
    else{
        message.channel.send("Error, dm vang")
    }
    }
}