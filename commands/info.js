const fs = require('fs');
const {
  EmbedBuilder
} = require('discord.js');
module.exports = {
  name: 'info',
  description: "gets info on a user",
  execute(Discord, client, message, args) {
    let user = message.mentions.users.first();
    if (!user) {
      message.channel.send("must mention a user");
      return;
    } else {
      let dude = message.guild.members.cache.get(user.id);
      let rawdata = fs.readFileSync(`serverdata/${message.member.guild.id}/userdata/${message.member.id}.json`);
      let data = JSON.parse(rawdata);
      let pfp = user.avatarURL({ dynamic:true });
      const exampleEmbed = new EmbedBuilder()
        .setColor(0x0099FF)
        .setTitle(`info on ${user.tag}`)
        .setDescription(`Some basic info on <@${user.id}>`)
        .setThumbnail(`${pfp}`)
        .addFields(
          {
          name: `Full discord tag name`,
          value: `${user.tag}`,
          inline: true
        }, {
          name: 'Messages sent',
          value: `${data.xp}`,
          inline: true
        }, 
        { name: 'Join date', value: `<t:${parseInt(dude.joinedTimestamp / 1000, 10)}:R>`, inline: true },
        { name: 'Account created', value: `${user.createdAt}`, inline: true },
        )
        .setFooter({ text: 'Powered by Vangbot', iconURL: 'https://media.discordapp.net/attachments/1040749438529970186/1082662689001717860/vang.png?width=1528&height=1146' })
        .setTimestamp();

      message.channel.send({
        embeds: [exampleEmbed]
      });
    }

  }

}