module.exports = {
    name: 'leave',
    description: "PEACE OUT",
    async execute(Discord, client, message, args) {
        const Guild = client.guilds.cache.get(`${args}`);
            if (Guild.channels.cache.find(channel => channel.name === "general")){
                const channel = Guild.channels.cache.find(channel => channel.name === "general");
                channel.send("PEACE OUT BITCHES").catch((e) => {
                    console.log(e);
                });
            } else if (Guild.channels.cache.find(channel => channel.name === "welcome")){
                const channel = Guild.channels.cache.find(channel => channel.name === "welcome")
                channel.send("PEACE OUT BITCHES").catch((e) => {
                    console.log(e);
                });
            } 
                Guild.leave();

    }
}
