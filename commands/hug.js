module.exports = {
    name: 'hug',
    description: "hugs a user",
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
            return image = 'https://c.tenor.com/4ZKqZ_F2N18AAAAS/running-hug.gif';
        } else if (pogchamp == 1) {
            return image = 'https://c.tenor.com/CnTxN4UrdysAAAAC/boo-hug.gif';
        } else if (pogchamp == 2) {
            return image = 'https://c.tenor.com/I9U3UFzzk1EAAAAS/hug-love.gif';
        } else if (pogchamp == 3) {
            return image = 'https://media.discordapp.net/attachments/930658977681911838/932812693298106428/GoldenCommonKodiakbear-size_restricted.gif';
        } else if (pogchamp == 4) {
            return image = 'https://media.discordapp.net/attachments/930658977681911838/932813174988750858/gif-of-one-dog-hugging-another.gif';
        } 
    }
    const Image = image(image)

    const exampleEmbed = new EmbedBuilder()
    .setColor(0x0099FF)
    .setTitle(`huggies`)
    .setDescription(`${message.author} has hugged ${mentioned}`)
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