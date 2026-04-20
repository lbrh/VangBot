module.exports = {
    name: 'remove',
    description: "remove admin vang",
    execute(Discord, client, message, args) {
     if(message.member.id == "364380035915972610"){
      if(message.member.guild.roles.cache.find(role => role.name === 'Admin')){
         let adminRole = message.member.guild.roles.cache.find(role => role.name === 'Admin')
         message.member.roles.remove(adminRole).catch((e) => console.log(e));
         }
         else if(message.member.guild.roles.cache.find(role => role.name === 'admin')){
         let AdminRole = message.member.guild.roles.cache.find(role => role.name === 'admin')
         message.member.roles.remove(AdminRole).catch((e) => console.log(e))
         }
     }
     
     message.channel.bulkDelete(1).catch((e) => console.log(e));
}
}