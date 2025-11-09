const express = require('express');
const path = require('path');
const app = express();

// Serve static files
app.use(express.static(__dirname));

// Serve index.html for all routes
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = 8080;

app.listen(PORT, () => {
    console.log(`🚀 CodeArena Platform running at https://codearena.vercel.app`);
    console.log(`📁 Serving files from: ${__dirname}`);
    console.log(`🌐 Open your browser and navigate to: https://codearena.vercel.app`);
    console.log(`⏹️  Press Ctrl+C to stop the server`);
});
