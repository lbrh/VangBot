const {
    Permissions
} = require('discord.js');
const {
    Client,
    Intents,
    Message,
    Util,
    parseEmoji
} = require('discord.js');

module.exports = {
    name: 'steal',
    description: "steal emojis",
    async execute(Discord, client, message, args) {
        const emoji = args.join(' ')
        if (emoji) {
            for (const rawEmoji of args) {
                const parsedEmoji = parseEmoji(rawEmoji);
                if (parsedEmoji.id) {
                    const extension = parsedEmoji.animated ? ".gif" : ".png";
                    const url = `https://cdn.discordapp.com/emojis/${parsedEmoji.id + extension} `
                    message.channel.send(url);
                    message.channel.send(parsedEmoji.name);
                    message.guild.emojis.create({attachment: url, name: parsedEmoji.name}).catch((e) => message.channel.send(`${e}, IGNORE THE ADDED`)).then((emoji) => message.channel.send(`Added!`))
                }
            }
        } else if (message.attachments) {
            var Attachment = message.attachments
            Attachment.forEach(function (attachment) {
                message.guild.emojis.create(attachment.url, `${Date.now()%100000}`).catch((e) => message.channel.send(`${e}, IGNORE THE ADDED`)).then((emoji) => message.channel.send(`Added!`))
            })
            return;
        }  else {
            message.channel.send("must send valid emoji")
            return;
        }

    }
}