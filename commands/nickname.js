module.exports = {
    name: 'nickname',
    description: "nickname vote for a user",
    execute(Discord, client, message, args) {
        let nickname = ""
        var user = message.mentions.members.first();
        for(let i = 1; i < args.length; i++){
            nickname = nickname  + args[i] + " ";
        }
        message.guild.members.fetch(user).then((member) => {
            member.setNickname(nickname)
        });
        console.log(nickname)
    }
}