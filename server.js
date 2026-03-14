const express = require('express');
const axios = require('axios');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3002;

// Allow requests from the dev server (CORS)
app.use(cors());
app.use(bodyParser.json({ limit: '1mb' }));

app.post('/api/chat', async (req, res) => {
  try {
    const messages = req.body.messages;
    if (!messages) return res.status(400).json({ error: 'No messages provided' });
    // If developer prefers a local mock (no OpenAI key or exhausted quota), enable mock mode
    // Set USE_MOCK_CHAT=true in .env to use this during development.
    const useMock = process.env.USE_MOCK_CHAT === 'true';
    if (useMock) {
      // basic deterministic mock reply that references user input
      const lastUser = messages.filter(m => m.role === 'user').slice(-1)[0];
      const reply = lastUser?.content
        ? `(Mock) I received: "${lastUser.content}" — this is a local development reply.`
        : '(Mock) Hello — this is a local development reply.';
      return res.json({ content: reply });
    }

    // provider selection: use CHAT_PROVIDER env variable ('openai', 'groq', or 'gemini')
    const provider = process.env.CHAT_PROVIDER || 'openai';
    
    if (provider === 'gemini') {
      const geminiKey = process.env.GOOGLE_GEMINI_API_KEY;
      if (!geminiKey) return res.status(500).json({ error: 'GOOGLE_GEMINI_API_KEY not set' });

      // Convert messages format for Gemini API
      const geminiMessages = messages
        .filter(m => m.role !== 'system')
        .map(m => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: m.content }]
        }));

      const geminiResp = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
        {
          contents: geminiMessages,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 800
          }
        },
        { headers: { 'Content-Type': 'application/json' } }
      );
      const content = geminiResp.data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      return res.json({ content });
    }
    
    if (provider === 'groq') {
      const groqKey = process.env.GROQ_API_KEY;
      const groqUrl = process.env.GROQ_API_URL || 'https://api.groq.com/v1/complete';
      if (!groqKey) return res.status(500).json({ error: 'GROQ_API_KEY not set' });

      // NOTE: adjust payload to match Groq API requirements
      const groqResp = await axios.post(
        groqUrl,
        { inputs: messages.map(m => m.content).join('\n') },
        { headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${groqKey}` } }
      );
      const content = groqResp.data?.output || groqResp.data?.text || '';
      return res.json({ content });
    }

    const openaiKey = process.env.OPENAI_API_KEY;
    if (!openaiKey) return res.status(500).json({ error: 'OPENAI_API_KEY not set' });

    const resp = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-4o-mini',
        messages,
        temperature: 0.7,
        max_tokens: 800
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${openaiKey}`
        }
      }
    );

    const content = resp.data?.choices?.[0]?.message?.content || '';
    res.json({ content });
  } catch (err) {
    // Pass detailed error for debugging to server logs
    console.error('Server /api/chat error', err?.response?.data || err.message || err);

    // If OpenAI returned an insufficient_quota error, return that to the client so UI can show a helpful message
    const apiErr = err?.response?.data?.error;
    if (apiErr && apiErr.type === 'insufficient_quota') {
      return res.status(402).json({ error: 'insufficient_quota', message: apiErr.message });
    }

    res.status(500).json({ error: 'Chat API request failed' });
  }
});

app.listen(port, () => {
  console.log(`Local API server listening at http://localhost:${port}`);
});
