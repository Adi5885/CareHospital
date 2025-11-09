const express = require('express');
const path = require('path');

const app = express();

// Serve static files from "public"
app.use(express.static(path.join(__dirname, "../public")));

// API routes
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "CodeArena API is running" });
});

app.get("/api/problems", (req, res) => {
  res.json([
    { id: 1, title: "Two Sum", difficulty: "Easy", category: "Array" },
    { id: 2, title: "Add Two Numbers", difficulty: "Medium", category: "Linked List" },
    { id: 3, title: "Longest Substring", difficulty: "Medium", category: "String" }
  ]);
});

// Serve frontend for all other routes
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

// For local development
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`🚀 CodeArena Platform running at https://codearena.vercel.app`);
    console.log(`📁 Serving files from: ${__dirname}`);
    console.log(`🌐 Open your browser and navigate to: https://codearena.vercel.app`);
  });
}

// Export for Vercel
module.exports = app;