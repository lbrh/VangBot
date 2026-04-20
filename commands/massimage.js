const Scraper = require("images-scraper")
const google = new Scraper({
   puppeteer: {
     headless: true,
   },
  });
module.exports = {
   name: 'massimage',
   description: "searches each arg for top three images",
   async execute(Discord, client, message, args) {
    //array1.forEach(element => console.log(element));
       const query = args.join(' ')
       if(query){
         const results = await google.scrape(query, 1).catch((e) => {message.channel.send(`${e}`)});
    
         message.channel.send(results[0].url).catch((e) => {message.channel.send(`${e}`)})
       }
       
}
}