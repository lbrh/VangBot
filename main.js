const Discord = require('discord.js'); //requiring discord.js 

const {Client, GatewayIntentBits, Partials, ButtonBuilder, ButtonStyle, ActionRowBuilder, ComponentType} = require('discord.js'); //declaring intents

const fs = require('fs'); //allows files to be read

require('dotenv').config(); //getting .env file 
const client = new Client({ 
  partials: [
    Partials.Channel
  ], 
  intents: [
    GatewayIntentBits.DirectMessages,
    GatewayIntentBits.Guilds,
		GatewayIntentBits.GuildMessages,
		GatewayIntentBits.MessageContent,
		GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildModeration,
    GatewayIntentBits.GuildEmojisAndStickers
], 
   
  });
client.commands = new Discord.Collection(); //getting commands folder
client.events = new Discord.Collection(); //getting events folder
client.slashCommands = new Discord.Collection();
['command_handler', 'event_handler'].forEach(handler => { //getting each file inside the handlers and requiring them (command handler and event handler)
    require(`./handlers/${handler}`)(client, Discord);
})

client.on('messageCreate', async (message) =>{
  const prefix = process.env.PREFIX || '-v'
  if (!message.content.startsWith(prefix) || message.author.bot) return;
  const args = message.content.slice(prefix.length).split(/ +/);
  let list = ""
  const commandfiles = fs.readdirSync('./commands/').filter(file => file.endsWith('.js')); //gets all js files in commands
  let rawdata = fs.readFileSync(`serverdata/${message.guild.id}/${message.guild.id}.json`);
  let data = JSON.parse(rawdata);
        
  if(args[1] == 'setallowed'){
    if(message.author.id != process.env.OWNER_ID){
      message.channel.send("not vang lol")
      return;
    }
  const all = new ButtonBuilder()
        .setLabel('all')
        .setStyle(ButtonStyle.Primary)
        .setCustomId('all')

  const none = new ButtonBuilder()
        .setLabel('none')
        .setStyle(ButtonStyle.Primary)
        .setCustomId('none')

  const pogo = new ButtonBuilder()
        .setLabel('pogo')
        .setStyle(ButtonStyle.Primary)
        .setCustomId('pogo')

  const public = new ButtonBuilder()
        .setLabel('public')
        .setStyle(ButtonStyle.Primary)
        .setCustomId('public')

 /* const nextPage1 = new ButtonBuilder()
        .setLabel('next page')
        .setStyle(ButtonStyle.Danger)
        .setCustomId('next-page1')
*/
  const buttonRow1 = new ActionRowBuilder().addComponents(all, none, pogo, public);

  const reply1 = await message.reply({content: 'Choose what commands you wish to have set up!', components: [buttonRow1]})
        
  const filter = (i) => i.user.id === message.author.id;
        
  const collector1 = reply1.createMessageComponentCollector({
      componentType: ComponentType.Button,
          filter,
          time: 10_000
        });
        
  collector1.on('collect', async (interaction) => {
      if (interaction.customId === 'all'){
          commandfiles.forEach(commanda => {
          commanda = commanda.replace(".js", "");
      list += `"${commanda}", `
      })
      data.allowed = list;
      fs.writeFileSync(`serverdata/${message.guild.id}/${message.guild.id}.json`, JSON.stringify(data));
      interaction.reply("Set!");
          return;
          }
      if (interaction.customId === 'none'){
          data.allowed = `"setallowedcustom","allowed","help","commands"`;
          fs.writeFileSync(`serverdata/${message.guild.id}/${message.guild.id}.json`, JSON.stringify(data));
          interaction.reply("Set!");
          return;
          }
      if (interaction.customId === 'pogo'){
          data.allowed = `"allowed","setallowedcustom","commands","fc","help","ign","privacy","raidnight","raids","team"`
          fs.writeFileSync(`serverdata/${message.guild.id}/${message.guild.id}.json`, JSON.stringify(data));
          interaction.reply("Set!");
          return;
          }
      if (interaction.customId === 'public'){
        commandfiles.forEach(commanda => {
          commanda = commanda.replace(".js", "");
          if(commanda === "admin" || commanda === "allrole" || commanda === "almondman" || commanda === "baroody" || commanda === "bump" || commanda === "fc" || commanda === "ign" || commanda === "nemoval" || commanda === "nice" || commanda === "no" || commanda === "privacy" || commanda === "remove" || commanda === "team" || commanda === "vang2024"){
            //baller
          }else{
            list += `"${commanda}", `
          }
          })
        data.allowed = list;
        fs.writeFileSync(`serverdata/${message.guild.id}/${message.guild.id}.json`, JSON.stringify(data));
          interaction.reply("Set!");
          return;
          }
        });  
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
      } 
  })

client.login(process.env.DISCORD_TOKEN);