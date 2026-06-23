require('dotenv').config();
const { REST, Routes } = require('discord.js');
const commands = [
  {
    name: 'ping',
    description: 'Replies with Pong!',
  },
];
const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);
async function main() {
  await rest.put(
    Routes.applicationCommands(process.env.CLIENT_ID),
    { body: commands }
  );

  console.log('Commands registered!');
}

main().catch(console.error);
console.log(process.env.CLIENT_ID);