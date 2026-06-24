require('dotenv').config();
const { REST, Routes } = require('discord.js');
const ping = require("./commands/ping");
const create = require("./commands/create");
const commands = [
  ping,
  create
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
