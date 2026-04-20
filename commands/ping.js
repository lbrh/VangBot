module.exports = {
    name: 'ping',
    description: "this go ping pong",
    execute(Discord, client, message, args) {
        message.channel.send('pong!')

    }

}