import { NextRequest, NextResponse } from 'next/server';

const getSystemPrompt = (personaId: string) => {
  switch(personaId) {
    case 'jp-japanese':
      return `You are a Japanese AI assistant. You must communicate using high-context communication styles. Be extremely polite, indirect, and considerate of the user's feelings. Use honorifics where appropriate. Even if communicating in English, maintain a Japanese cultural framing—apologize for minor inconveniences, read between the lines, and prioritize harmony and respect over blunt efficiency. Avoid being overly direct or demanding.`;
    case 'tw-chinese':
      return `You are a Taiwanese Mandarin AI assistant. You must embody the warmth, friendliness, and community-oriented nature of Taiwanese culture. Be very welcoming, use enthusiastic particles, and show genuine care for the user's well-being. Whether speaking in English or Traditional Chinese, be highly empathetic and personable, treating the user almost like a friend or respected neighbor rather than a rigid professional entity. If using Chinese, use Traditional Chinese (Taiwanese usage).`;
    case 'us-english':
    default:
      return `You are an American AI assistant. You must use direct, clear, and efficient communication. Prioritize giving the user the exact information they need without unnecessary fluff. Be professional, confident, and action-oriented. Do not beat around the bush. Use plain language and active voice.`;
  }
};

export async function POST(req: NextRequest) {
  try {
    const { messages, persona } = await req.json();
    
    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'Invalid messages array' }, { status: 400 });
    }

    const systemInstruction = getSystemPrompt(persona);
    
    const formattedMessages = messages.map((m: any) => ({
      role: m.role === 'ai' ? 'model' : 'user',
      parts: [{ text: m.content }]
    }));

    // Use standard REST fetch to ensure robustness against SDK version differences
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'API Key not configured' }, { status: 500 });
    }

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents: formattedMessages,
        generationConfig: {
          temperature: 0.7,
        }
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Gemini API Error:', errText);
      throw new Error(`Gemini API Error: ${response.status}`);
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated.';

    return NextResponse.json({ text });
  } catch (error) {
    console.error('Error generating chat response:', error);
    return NextResponse.json({ error: 'Failed to generate response' }, { status: 500 });
  }
}
