// server.js
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config(); // Load .env variables

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Load API key from .env
const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

// Root route
app.get("/", (req, res) => {
  res.send("<h1>✅ Server is running!</h1>");
});

// Chat route using Google Generative AI (Gemini)
app.post("/chat", async (req, res) => {
  const { message } = req.body;

  try {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GOOGLE_API_KEY}`,
      {
        contents: [
          {
            parts: [{ text: message }]
          }
        ]
      },
      {
        headers: {
          "Content-Type": "application/json"
        }
      }
    );

    // Extract reply safely
    const reply =
      response.data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "⚠️ No reply from API";

    res.json({ reply });
  } catch (err) {
    console.error("❌ API Error:", err.response?.data || err.message);
    res.status(500).json({ reply: "Error calling API" });
  }
});

// Start server on PORT from .env or default 5000
const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
