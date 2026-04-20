
const fs = require('fs');
const { parse } = require('querystring');
const { parseArgs } = require('util');

module.exports = {
    name: 'game',
    description: "set games",
    execute(Discord, client, message, args) {
        function del(){
            message.channel.bulkDelete(2).catch((e) => console.log(e));
        }
        if(!message.guild.id == "887392662871736350"){
            console.log("LO:KLAJDFS")
            return;
        }
        console.log("1")
        const valorant = message.guild.roles.cache.find(role => role.name === "Valorant");
        const rl = message.guild.roles.cache.find(role => role.name === "Rocket League");
        const r6 = message.guild.roles.cache.find(role => role.name === "R6 Seige");
        const lol = message.guild.roles.cache.find(role => role.name === "League of Legends");
        const cod = message.guild.roles.cache.find(role => role.name === "Call of Duty")
        const overwatch = message.guild.roles.cache.find(role => role.name === "Overwatch")
        const apex = message.guild.roles.cache.find(role => role.name === "Apex")
        const twok = message.guild.roles.cache.find(role => role.name === "2k")
        const csgo = message.guild.roles.cache.find(role => role.name === "CSGO")
        const minecraft = message.guild.roles.cache.find(role => role.name === "Minecraft")
       
        var member = message.author
        if(!args == "Clear" || "clear" || "remove" || "Remove"){
            if(args == "Valorant" || args == "valorant" || args == "V" || args == "v"){
                console.log("valorant")
                message.guild.members.cache.get(message.author.id).roles.add(valorant).catch((e) => console.log(e));
            }
            else if(args == "RL" || args == "rl" || args == "Rl" || args == "rocket league" || args == "Rocket League" || args == "Rocket League"){
                message.guild.members.cache.get(message.author.id).roles.add(rl).catch((e) => console.log(e));
            }
            else if(args == "R6" || args == "r6" || args == "Rainbow" || args == "Seige"){
                message.guild.members.cache.get(message.author.id).roles.add(r6).catch((e) => console.log(e));
            }
            else if(args == "Lol" || args == "LOL" || args == "Lol" || args == "Leauge" || args == "League of legends" || args == "league of legends"){
                message.guild.members.cache.get(message.author.id).roles.add(lol).catch((e) => console.log(e));
            }
            else if(args == "cod" || args == "COD" || args == "Call of duty" || args == "call of duty" || args == "Call of Duty"){
                message.guild.members.cache.get(message.author.id).roles.add(cod).catch((e) => console.log(e));
            }
            else if(args == "Overwatch" || args == "overwatch" || args == "OW"){
                message.guild.members.cache.get(message.author.id).roles.add(overwatch).catch((e) => console.log(e));
            }
            else if(args == "Apex" || args == "apex"){
                message.guild.members.cache.get(message.author.id).roles.add(apex).catch((e) => console.log(e));
            }
            else if(args == "2k" || args == "2K"){
                message.guild.members.cache.get(message.author.id).roles.add(twok).catch((e) => console.log(e));
            }
            else if(args == "CSGO" || args == "csgo" || args == "Csgo"){
                message.guild.members.cache.get(message.author.id).roles.add(csgo).catch((e) => console.log(e));
            }
            else if(args == "Minecraft" || args == "minecraft" || args == "MC" || args == "Mc" || args == "mc"){
                message.guild.members.cache.get(message.author.id).roles.add(minecraft).catch((e) => console.log(e));
            }
        }
        else if(args == "clear" || args == "Clear"){
            message.guild.members.cache.get(message.author.id).roles.remove(valorant).catch((e) => console.log(e))
            message.guild.members.cache.get(message.author.id).roles.remove(rl).catch((e) => console.log(e))
            message.guild.members.cache.get(message.author.id).roles.remove(r6).catch((e) => console.log(e))
            message.guild.members.cache.get(message.author.id).roles.remove(lol).catch((e) => console.log(e))
            message.guild.members.cache.get(message.author.id).roles.remove(cod).catch((e) => console.log(e))
            message.guild.members.cache.get(message.author.id).roles.remove(overwatch).catch((e) => console.log(e))
            message.guild.members.cache.get(message.author.id).roles.remove(apex).catch((e) => console.log(e))
            message.guild.members.cache.get(message.author.id).roles.remove(twok).catch((e) => console.log(e))
            message.guild.members.cache.get(message.author.id).roles.remove(csgo).catch((e) => console.log(e))
            message.guild.members.cache.get(message.author.id).roles.remove(minecraft).catch((e) => console.log(e))
            message.reply("games removed!")
            setTimeout(del, 3000)
            return;

        }
        else{
            message.channel.send("Error, not valid game name! Try again.")
            setTimeout(del, 3000)
            return;
        }
        message.reply("Roles updated!")
        setTimeout(del, 3000)
    }
}
