require('dotenv').config();
const fs = require('fs');
const prefix = '-v ';
module.exports = (Discord, client, message) =>{
  
    if(message.author.bot || message.channel.isDMBased()){
        return;
    }
    
    const userFileName = `serverdata/${message.guild.id}/userdata/${message.author.id}.json`;
    if(!fs.existsSync(userFileName)){
    var userData = {"id" : [message.author.id],
    "tag" : [message.author.tag],
    "fc" : [0], 
    "team" : ["Unknown"],
    "ign" : ["Unknown"],
    "xp" : [0],
    "privacy" : ["private"]
}
    var userDataString = JSON.stringify(userData);
    fs.writeFile(`serverdata/${message.guild.id}/userdata/${message.author.id}.json`, userDataString, function(err, result) {
        if(err) console.log('error', err);
    });
} else if(fs.existsSync(userFileName)){
    let rawdata = fs.readFileSync(`serverdata/${message.guild.id}/userdata/${message.author.id}.json`);
    let data = JSON.parse(rawdata);
    data.xp = parseInt(data.xp) + 1;
    fs.writeFileSync(`serverdata/${message.guild.id}/userdata/${message.author.id}.json`, JSON.stringify(data));
}
    
    //commands
    if (!message.content.startsWith(prefix) || message.author.bot) return;
    const args = message.content.slice(prefix.length).split(/ +/);
    const command = args.shift().toLowerCase();
  
    //add allowed
    function cmd(command) {
        if(command == "setallowed"){
            return;
        }
        const commandfiles = fs.readdirSync('./commands/').filter(file => file.endsWith('.js')); //gets all js files in commands
        let rawdata = fs.readFileSync(`serverdata/${message.guild.id}/${message.guild.id}.json`);
        let data = JSON.parse(rawdata); 
        if(command === "setwelcomechannel"){
        data.welcomeChannel = args;
        fs.writeFileSync(`serverdata/${message.guild.id}/${message.guild.id}.json`, JSON.stringify(data));
        message.channel.send("Set!")
        return;
    } else if(command === "setwelcomemessage"){
        data.welcomeStatement = args;
        fs.writeFileSync(`serverdata/${message.guild.id}/${message.guild.id}.json`, JSON.stringify(data));
        message.channel.send("Set!")
        return;
    } 
    let found = false;
    commandfiles.forEach(commands => {
        commands = commands.replace(".js", "");
        if(command == commands && data.allowed.includes(command)){
            client.commands.get(command).execute(Discord, client, message, args)
            console.log(command + " at " + Date())
            found = true;
            return;
        }
    })
    if(!found){
        message.reply("It seems this isnt a command or isnt allowed in this server. Message TheVang88#6918 if this is an error.");
        return;
    }
}
      
    cmd(command);
    return;
}
