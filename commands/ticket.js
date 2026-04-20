
module.exports = {
    name: 'ticket',
    description: "ticket",
    execute(Discord, client, message, args) {
        let text = "";
        for(var i = 1; i<args.length; i++){
          text = text + args[i] + " ";
        }
        message.attachments.forEach(attachment => {
          text = text + attachment.url + " ";
        })
         console.log(`${message.content}`)
    if(message.channel.isDMBased()){
          let guildz = client.guilds.cache.get('1065412170122285057');
          userchannel = client.channels.cache.find(channel => channel.name === `ticket-from-${message.author.id}`)
          if(userchannel){
            userchannel.send(`New ticket recieved from: ${message.author}\n" ${text}"`)
          } else {
          guildz.channels.create({
            name: `ticket-from-${message.author.id}`,
            parent: '1086361747499270175',
            // your permission overwrites or other options here
        }).then((channel) => {
          channel.send(`New ticket recieved from: ${message.author}\n" ${text}"`)
        });
      }
      } 
    }
}