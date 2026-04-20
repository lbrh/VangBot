const fs = require('fs');
module.exports = {
    name: 'snipe',
    description: "snipe",
    execute(Discord, client, message, args){
        try{
            let rawdata = fs.readFileSync(`serverdata/${message.guild.id}/${message.guild.id}.json`);
            let data = JSON.parse(rawdata);
            message.channel.send(data.snipe);
          } catch(e){
            console.log(e);
          }
          
          
          
    
    }
    
    }