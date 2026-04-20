
  module.exports = {
    name: 'timer',
    description: "timer",
    execute(Discord, client, message, args) {
        message.channel.send("timer set.")
        setTimeout(function(){ 
            message.reply(`timer is done!`)
         }, 
         args * 60000);
        // 2000);
    }
}