require('dotenv').config();
const { Client, Events, GatewayIntentBits }=require('discord.js');
const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });
client.on(Events.ClientReady, readyClient => {
  console.log(`Logged in as ${readyClient.user.tag}!`);
});
client.on("messageCreate", (message) =>{
    if(message.author.bot){
        return ;
    }
    else{
        message.reply("Hi from Bot");
    }
})

client.login(process.env.DISCORD_TOKEN);