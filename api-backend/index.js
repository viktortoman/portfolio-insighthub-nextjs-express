const express = require('express');
const cors = require('cors');
const { GoogleGenAI } = require('@google/genai');
const http = require('http');

// Load environment variables (dotenv is for local testing, Docker uses them directly)
require('dotenv').config();

const app = express();
const PORT = process.env.NODE_API_PORT || 3001;
const HOST = '0.0.0.0'; // Listening on all interfaces inside the container

// --- CRITICAL CONFIGURATION: GEMINI SETUP ---
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

console.log('Geminio API key is ', GEMINI_API_KEY);

if (!GEMINI_API_KEY) {
  console.error("CRITICAL ERROR: GEMINI_API_KEY is not set. The server cannot start.");
  process.exit(1); // Crash on startup if the key is missing
}

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:3000');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Credentials', 'true');

  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }

  next();
});

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
const model = 'gemini-2.5-flash';

app.use(express.json());


// Health Check
app.get('/api/status', (req, res) => {
  res.json({ status: 'Express AI backend is running!' });
});

// Summarization Endpoint
app.post('/api/summarize', async (req, res) => {
  const { documentText } = req.body;

  if (!documentText || documentText.length < 50) {
    return res.status(400).json({ message: 'Document text must be at least 50 characters long.' });
  }

  const prompt = `You are an expert document analyst. Analyze the following document and provide a concise summary (max 3 sentences) and extract 5 to 7 key terms or entities. 
                    
                    The summary and keywords MUST be in the same language as the DOCUMENT provided. 
                    
                    Return the response ONLY as a JSON object with two keys: 'summary' (string) and 'keywords' (string[]). 
                    DOCUMENT: ${documentText}`;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
    });

    const rawText = response.text.trim();

    if (!rawText || rawText.length < 10) {
      return res.status(500).json({ message: 'Gemini returned an empty or invalid response.' });
    }

    const startIndex = rawText.indexOf('{');
    const endIndex = rawText.lastIndexOf('}');

    if (startIndex === -1 || endIndex === -1) {
      return res.status(500).json({ message: 'Gemini did not return a valid JSON structure.' });
    }

    const jsonString = rawText.substring(startIndex, endIndex + 1);
    const result = JSON.parse(jsonString);

    res.status(200).json({
      message: 'Document analyzed successfully',
      data: result,
    });

  } catch (error) {
    console.error("Gemini API Crash/Parsing Error:", error);
    res.status(500).json({ message: 'Failed to process document or model returned invalid format.' });
  }
});


// --- START SERVER ---
const server = http.createServer(app);
server.listen(PORT, HOST, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});