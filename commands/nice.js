
module.exports = {
    name: 'nice',
    description: "very nice",
    execute(Discord, client, message, args){
        function between(min, max) {
            return Math.floor(
                Math.random() * (max - min) + min
            )
        }
        const pogchamp = between(0, 4);
        if (pogchamp == 0) {
            const attachment = 'https://media.discordapp.net/attachments/670091574193160192/776086364478373898/AndyThumbsUp.gif';
            message.channel.send(attachment)
        } else if (pogchamp == 1) {
            const attachment = 'https://giphy.com/gifs/cjidf45JpZ2AMvV6OJ';
            message.channel.send(attachment)
        } else if (pogchamp == 2) {
            const attachment = 'https://images-ext-2.discordapp.net/external/jSpE7iJ8Q8AnRX6eteSivdhlgCFzmsTdNoBvPnp316c/https/media.discordapp.net/attachments/535491545340575744/632370550345433118/GIF.gif';
            message.channel.send(attachment)
        } else if (pogchamp == 3) {
            const attachment = 'https://images-ext-2.discordapp.net/external/jHi78uWF9gu2ZORDINJ7VHOoZ_D1Ds1HEg96sJ7_Y9s/https/media.discordapp.net/attachments/670091574193160192/776089755099463710/ezgif-3-702209c9e40d.gif';
            message.channel.send(attachment);
        } 
        
    
    }
    
    }

