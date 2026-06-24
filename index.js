const {CreateServer} = require("./server");
require('dotenv').config();
const {ConnectToMongoDB}  = require("./connection");
const { Client, Events, GatewayIntentBits }=require('discord.js');
const { connection } = require("mongoose");
const {CreateUser}=require("./controllers/users");
const {CreateShortID,GenerateMessage}=require("./controllers/urls");
const {HandleURL} = require("./service");

//Connect
ConnectToMongoDB("mongodb://127.0.0.1:27017/discord").then(()=> console.log("MongoDB running..."));
//Server Creation
CreateServer(8000);

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });
client.on(Events.ClientReady, readyClient => {
  console.log(`Logged in as ${readyClient.user.tag}!`);
});
client.on("messageCreate", async (message) =>{
    if(message.author.bot){
        return ;
    }
    if(message.content.toLowerCase().startsWith("create")){
      
      let reply = await HandleURL(message) ;
      message.reply(reply);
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