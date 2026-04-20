const random = require('@sefinek/random-animals');

module.exports = {
    name: 'bird',
    description: "bird",
    execute(Discord, client, message, args) {
     random.bird().then(res => message.channel.send(res.data.message)); 
    }
}
