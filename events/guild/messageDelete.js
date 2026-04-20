const fs = require('fs');
module.exports = async (Discord, client, message) =>{
  try{
    let rawdata = fs.readFileSync(`serverdata/${message.guild.id}/${message.guild.id}.json`);
    let data = JSON.parse(rawdata);
    data.snipe = `The message : "${message.content}" by ${message.author} in ${message.channel} was deleted.`
    fs.writeFileSync(`serverdata/${message.guild.id}/${message.guild.id}.json`, JSON.stringify(data));
  } catch{
    console.log("message delete err");
  }
  
    }