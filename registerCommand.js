require('dotenv').config();
const { REST, Routes } = require('discord.js');
const ping = require("./commands/ping");
const create = require("./commands/create");
const play = require("./commands/play");
const commands = [
  ping,
  create,
  play,
];
const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);
async function main() {
  await rest.put(
    Routes.applicationCommands(process.env.CLIENT_ID),
    { body: commands }
  );

  console.log('Commands registered!');
  const registered = await rest.get(
    Routes.applicationCommands(process.env.CLIENT_ID)
);

console.log("\nCommands available on Discord:");

registered.forEach(command => {
    console.log(`/${command.name}`);
});
}

main().catch(console.error);
