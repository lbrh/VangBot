module.exports = {
    name: 'ship',
    description: "ship ",
    execute(Discord, client, message, args) {
        function between(min, max) {
            return Math.floor(
                Math.random() * (max - min) + min
            )
        }
    
        const mentioned1 = message.mentions.members.first(); 
        if(mentioned1){
            const x = Math.round(message.member.id % 10000000000)
            const y = Math.round(mentioned1.id % 10000000000)
            const z = Math.round((x+y)/100000000/2)
            message.channel.send(`you two are ${z}% compatible`)
        }
        else{
            message.channel.send("must mention valid user")
        }
        
}
}