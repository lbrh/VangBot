  module.exports = {
    name: 'bump',
    description: "timer for bump",
    execute(Discord, client, message, args) {
      const bump = message.guild.roles.cache.find(role => role.name === "bumper")
            if (typeof bump === undefined) {
message.reply("Error: could not find 'bumper' role")
            return;
            }
            else{
        message.channel.send("timer set.")
            }
        setTimeout(function(){ 
            message.reply(`time for another bump! ${bump}. dont forget to do -v bump again`).catch(() => {message.channel.send("Error (probably a bot permisions issue, try upping my permisions)")})
         }, 
         7200000);
        // 2000);
    }
}