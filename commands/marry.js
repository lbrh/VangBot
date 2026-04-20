module.exports = {
    name: 'marry',
    description: "marries a user",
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
            return image = 'https://c.tenor.com/EWljgdlLbhcAAAAC/the-simpsons-homer-simpson.gif';
        } else if (pogchamp == 1) {
            return image = 'https://c.tenor.com/K6xMm3nxBg4AAAAC/marriage-marry.gif';
        } else if (pogchamp == 2) {
            return image = 'https://c.tenor.com/R_ysqay1QkoAAAAC/anineogray-wedding.gif';
        } else if (pogchamp == 3) {
            return image = 'https://c.tenor.com/wPEk8jfiDXAAAAAC/love-amour.gif';
        } else if (pogchamp == 4) {
            return image = 'https://c.tenor.com/onRe_6jABMcAAAAC/ring-will-you-marry-me.gif';
        } 
    }
    const Image = image(image)

        const embed = new Discord.MessageEmbed()
        .setDescription(`${sender} marries ${mentioned}. How sweet!`)
        .setImage(Image)
        .setColor('#34deeb')
       // .setTitle('-v hug');
        
       if(mentioned != undefined){
        message.channel.send({ embeds: [embed] }).catch(() => {message.channel.send("Error, dm vang")})
    }
    else if(mentioned === undefined){
         message.channel.send("must mention a valid user!")
    }
    else{
        message.channel.send("Error, dm vang")
    }
    }
}