require("dotenv").config();

const fs = require("fs");
const path = require("path");

const {
    Client,
    GatewayIntentBits,
    Collection
} = require("discord.js");

const connectDB = require("./config/database");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildVoiceStates,
        GatewayIntentBits.GuildPresences,
        GatewayIntentBits.GuildMembers
    ]
});
connectDB();

const eventsPath = path.join(__dirname, "events");

fs.readdirSync(eventsPath).forEach(file => {

    const event = require(`./events/${file}`);

    console.log(file, typeof event);

    if (typeof event === "function") {
        event(client);
    } else {
        console.log(`${file} is broken`);
    }
});


client.commands = new Collection();

const commandsPath = path.join(__dirname, "commands");

fs.readdirSync(commandsPath).forEach(file => {
    const command = require(`./commands/${file}`);

    if (!command.name || !command.execute) {
        console.log(`${file} invalid command`);
        return;
    }

    client.commands.set(command.name, command);
});
client.login(process.env.DISCORD_TOKEN);