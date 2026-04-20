const fs = require('fs');
module.exports = (Discord, client, guildMember) =>{
   console.log(`A user has joined ${guildMember.guild} at ${Date()}`)
   const userFileName = `serverdata/${guildMember.guild.id}/userdata/${guildMember.id}.json`;
    if(!fs.existsSync(userFileName)){
    var userData = {"id" : [guildMember.id],
    "tag" : [guildMember.tag],
    "fc" : [0], 
    "team" : ["Unknown"],
    "ign" : ["Unknown"],
    "xp" : [0],
    "privacy" : ["private"]
}
    var userDataString = JSON.stringify(userData);
    fs.writeFile(`serverdata/${guildMember.guild.id}/userdata/${guildMember.id}.json`, userDataString, function(err, result) {
        if(err) console.log('error', err);
    });
   }
}
   
    
