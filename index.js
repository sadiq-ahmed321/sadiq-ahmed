const { Client } = require('discord.js-selfbot-v13');
const express = require('express');
const http = require('http');

const client = new Client({ checkUpdate: false });
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('WINDS Status: 24/7 Active & Running');
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running and listening on port ${PORT}`);
});

// Keep-alive ping har 5 minute mein
setInterval(() => {
  http.get(`http://localhost:${PORT}`, () => {}).on('error', (err) => {
    console.error('Keep-alive ping error:', err.message);
  });
}, 5 * 60 * 1000);

const setDndOnly = () => {
  if (!client.user) return;
  client.user.setPresence({
    status: 'dnd',
    activities: []
  });
};

client.on('ready', () => {
  console.log(`[+] Logged in successfully as ${client.user.tag}!`);
  setDndOnly();

  // Har 10 minute mein sirf DND ensure karega, koi activity set nahi hogi
  setInterval(() => {
    setDndOnly();
    console.log('[+] Status maintained: DND (No Activity)');
  }, 10 * 60 * 1000);
});

const token = process.env.DISCORD_TOKEN;
if (!token) {
  console.error('DISCORD_TOKEN environment variable missing hai!');
  process.exit(1);
}

client.login(token);
