const fs = require('fs');
module.exports = {
    name: 'setallowedcustom',
    description: "sets allowed commands for a sever",
    execute(Discord, client, message, args) {
    let rawdata = fs.readFileSync(`serverdata/${message.guild.id}/${message.guild.id}.json`);
    let data = JSON.parse(rawdata);
    data.allowed = args;
    fs.writeFileSync(`serverdata/${message.guild.id}/${message.guild.id}.json`, JSON.stringify(data));
    message.channel.send("Set!")
    }
}
/* 
else if(args[1] == 'setallowedcustom'){
        var array = []
        commandfiles.forEach(commanda => {
        var command = commanda.replace(".js", "");
        var button = new ButtonBuilder()
          .setLabel(`${command}`)
          .setStyle(ButtonStyle.Primary)
          .setCustomId(`${command}`)
          array.push(button)
        })
        var arr = [];
        for(var i = 0; i<array.length; i++){
            console.log(i);
            if(i+1 > array.length){
              var buttonRow = new ActionRowBuilder().addComponents(array[i]);
              arr.push(buttonRow);
            } else if(i+2 > array.length){
              var buttonRow = new ActionRowBuilder().addComponents(array[i],array[i+1]);
              arr.push(buttonRow);
            } else if(i+3 > array.length){
              var buttonRow = new ActionRowBuilder().addComponents(array[i],array[i+1],array[i+2]);
              arr.push(buttonRow);
            } else if(i+4 > array.length){
              var buttonRow = new ActionRowBuilder().addComponents(array[i],array[i+1],array[i+2],array[i+3]);
              arr.push(buttonRow);
            } else{
            var buttonRow = new ActionRowBuilder().addComponents(array[i],array[i+1],array[i+2],array[i+3],array[i+4]);
            arr.push(buttonRow);
            }
            i +=4;
          }
          console.log("made it this far");
          try{
          const reply = await message.reply({content: 'Choose what commands you wish to have set up!', components: [array[0], array[1]]})
          console.log("made it this far");
          const filter = (i) => i.user.id === message.author.id;
          
          const collector = reply.createMessageComponentCollector({
          componentType: ComponentType.Button,
            filter,
            //time: 10_000
          });
  
          collector.on('collect', async (interaction) => {
            list = data.allowed;
            list += `,"${interaction.customId}"`
            data.allowed = list;
            fs.writeFileSync(`serverdata/${message.guild.id}/${message.guild.id}.json`, JSON.stringify(data));
            interaction.reply("Set!");
                return;  
        })
        collector1.on('end', () => {
          all.setDisabled(true);
          none.setDisabled(true);
          pogo.setDisabled(true);
          public.setDisabled(true);
  
          reply1.edit({
            content: 'Choose what commands you wish to have set up!\n*No more time :(*',
            components: [buttonRow1]
          })
        })
          } catch (e) {
            console.log(e);
          }
          
      }
    */