export default async function handler(req, res) {
    // Only allow POST requests
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    try {
        const { prompt } = req.body;
        const apiKey = process.env.GROQ_API_KEY;

        // Verify API key exists in Vercel Environment Variables
        if (!apiKey) {
            return res.status(500).json({ error: 'Server configuration error: API Key missing' });
        }

        // Call Groq API via Server-Side (Hidden Key)
        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                messages: [{ role: 'user', content: prompt }],
                model: 'llama-3.1-8b-instant'
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error?.message || 'Failed to fetch from Groq API');
        }

        // Return the AI response to the frontend
        return res.status(200).json(data);

    } catch (error) {
        console.error('API Handler Error:', error);
        return res.status(500).json({ error: error.message || 'Internal Server Error' });
    }
}
