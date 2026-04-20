const { Configuration, OpenAIApi } = require("openai");
const { PermissionsBitField } = require('discord.js');
const configuration = new Configuration({
    apiKey: process.env.OPENAI_API_KEY
  });
  const openai = new OpenAIApi(configuration);


module.exports = {
   name: 'image',
   description: "ai image search",
   async execute(Discord, client, message, args) {
    const { Permissions } = require('discord.js');  
       const query = args.join(' ')
       
       if(message.member.roles.cache.some(role => role.name === 'Server Booster') == false && message.member.permissions.has(PermissionsBitField.Flags.KickMembers, false)){
        message.channel.send("must be a server booster to unlock this feature.");
        return;
       }
       
    console.log(query)
    try {
    const response = await openai.createImage({
        prompt: `${query}`,
        n: 1,
        size: "1024x1024",
      })
      var image_url = response.data.data[0].url;
     
        message.channel.send(image_url).catch((error) => {
      message.channel.send(`${error}`);
    });
      
    } catch (error) {
        if (error.response) {
            message.channel.send(`${error.response.status}`);
            message.channel.send(`${error.response.data}`);
           } else {
               message.channel.send(`${error.message}`);
           }
         }
      

   
  


 
return;
 
  
}}
