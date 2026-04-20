const { SlashCommandBuilder } = require("@discordjs/builders");




module.exports = {
    name: '8ball',
    description: "8ball",
    execute(Discord, client, message, args) {
        function between(min, max) {
            return Math.floor(
                Math.random() * (max - min) + min
            )
        }
        
        const pogchamp = between(0, 5);
        let verdict = '';
        if (pogchamp == 0) verdict = 'yes';
        else if (pogchamp == 1)  verdict = 'no';
        else if (pogchamp == 2) verdict = 'maybe';
        else if (pogchamp == 3) verdict = 'ask again';
        else if (pogchamp == 4) verdict = 'idk';
        message.channel.send(verdict);
        
        }
    }

