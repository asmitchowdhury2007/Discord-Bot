
const express = require("express");
require('dotenv').config();
const {ConnectToMongoDB}  = require("./connection");
const { Client, Events, GatewayIntentBits }=require('discord.js');
const { connection } = require("mongoose");
const {CreateUser}=require("./controllers/users");
//Connect
ConnectToMongoDB("mongodb://127.0.0.1:27017/discord").then(()=> console.log("MongoDB running..."));


const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });
client.on(Events.ClientReady, readyClient => {
  console.log(`Logged in as ${readyClient.user.tag}!`);
});
client.on("messageCreate", (message) =>{
    if(message.author.bot){
        return ;
    }
    if(message.content.toLowerCase().startsWith("create")){
      console.log(message);
      CreateUser(message);
      let url = message.content.toLowerCase().split("create")[1];
      let reply = "Generated URL" + url;
      message.reply(reply);
    }
    else{
        console.log(message);
        message.reply("Hi from Bot");
    }
});

client.on(Events.InteractionCreate, async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'ping') {
    console.log(interaction)
    await interaction.reply('Pong!');
  }
});

client.login(process.env.DISCORD_TOKEN);