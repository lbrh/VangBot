const { Configuration, OpenAIApi } = require("openai");
const { PermissionsBitField } = require('discord.js');
const configuration = new Configuration({
    apiKey: process.env.OPENAI_API_KEY
  });
  const openai = new OpenAIApi(configuration);



module.exports = {
   name: 'text',
   description: "ai text search",
   async execute(Discord, client, message, args) {
    const { Permissions } = require('discord.js');  
       const query = args.join(' ')
       
       
   
    console.log(query)
    try {
        const completion = await openai.createCompletion({
          model: "text-davinci-003",
          prompt: `${query}`,
          // temperature : 0.9,
          "max_tokens": 700,
        })  
          if(completion.data.choices[0].text.length < 2000){
          message.channel.send(completion.data.choices[0].text).catch((error) => {
              message.channel.send(`${error} funny error`);
            });
          } else {
            var fs = require('fs');
            var result = completion.data.choices[0].text;
            fs.writeFile('thing.txt', result, err => {
              if (err) {
                console.error(err);
              }})
            message.channel.send({
              files: ['thing.txt']
          });
          }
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

 