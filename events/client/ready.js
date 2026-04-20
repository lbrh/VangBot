const Discord = require('discord.js');

require('dotenv').config();
const fs = require('fs');
const prefix = '-v ';
const {Client, Intents} = require('discord.js');


module.exports = () =>{
    console.log(`Logged in`);
    console.log(Date())
}