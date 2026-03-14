export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }
  const { messages } = req.body;
  if (!messages) {
    res.status(400).json({ error: 'No messages provided' });
    return;
  }

  try {
    const geminiKey = process.env.GOOGLE_GEMINI_API_KEY;
    
    if (!geminiKey) {
      res.status(500).json({ error: 'Google Gemini API key not configured' });
      return;
    }

    // Convert messages format for Gemini API
    const geminiMessages = messages
      .filter(m => m.role !== 'system')
      .map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }]
      }));

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          contents: geminiMessages,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 500
          }
        })
      }
    );

    const data = await response.json();
    
    if (!response.ok) {
      console.error('Gemini API error:', data);
      res.status(500).json({ error: 'Gemini API request failed' });
      return;
    }

    const content = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    res.status(200).json({ content });
  } catch (err) {
    console.error('Gemini error', err);
    res.status(500).json({ error: 'Gemini request failed' });
  }
}
