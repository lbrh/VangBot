const meow = require("random-meow");
module.exports = {
    name: 'cat',
    description: "posts cat",
    execute(Discord, client, message, args) {
        meow().then(url => message.channel.send(url)).catch(console.error);
    }

}