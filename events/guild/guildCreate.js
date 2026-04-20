const fs = require('fs');
module.exports = (Discord, client, guild) =>{
   var guildData = {
    "id" : [guild.id],
   "tag" : [guild.name],
   "invDate" : [Date()],
   "for" : [""],
   "welcomeStatement" : ["Welcome!"],
   "welcomeChannel" : ["general"],
   "logsChannel" : ["logs"],
   "allowed" : [""],
   "snipe" : [""]
   }
   if(fs.existsSync(`serverdata/${guild.id}`)){
    fs.rmSync(`serverdata/${guild.id}`, { recursive: true, force: true });
   }
   var guildDataString = JSON.stringify(guildData);
   fs.mkdirSync(`serverdata/${guild.id}`);
   fs.mkdirSync(`serverdata/${guild.id}/userdata`);
   fs.writeFile(`serverdata/${guild.id}/${guild.id}.json`, guildDataString, function(err, result) {
       if(err) console.log(err)
   });
    console.log("Joined a new guild: " + guild.name + " at " + Date());
}


