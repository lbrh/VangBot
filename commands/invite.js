module.exports = {
    name: 'invite',
    description: "invite link",
    execute(Discord, client, message, args) {
        message.channel.send('https://discord.com/api/oauth2/authorize?client_id=623971829542944768&permissions=8&scope=bot')

    }

}