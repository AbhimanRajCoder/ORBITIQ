import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { message, systemPrompt, history } = await request.json();

    const HF_TOKEN = process.env.Hugging_Face_API;

    if (!HF_TOKEN) {
      return NextResponse.json(
        { error: 'AI service not configured' },
        { status: 500 }
      );
    }

    // Build OpenAI-compatible messages array
    const messages = [
      { role: 'system', content: systemPrompt },
    ];

    // Add recent history
    if (history && history.length > 0) {
      messages.push(...history.slice(-6));
    }

    // Add current message
    messages.push({ role: 'user', content: message });

    const response = await fetch(
      'https://router.huggingface.co/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${HF_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'mistralai/Mistral-7B-Instruct-v0.2:featherless-ai',
          messages: messages,
          max_tokens: 500,
          temperature: 0.7,
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('HuggingFace API error:', errorData);

      if (response.status === 503) {
        return NextResponse.json(
          { response: 'The AI model is currently loading. Please try again in a few moments.' },
          { status: 200 }
        );
      }

      return NextResponse.json(
        { error: `AI service error: ${response.status}` },
        { status: 500 }
      );
    }

    const data = await response.json();
    const aiResponse = data.choices?.[0]?.message?.content || 'I apologize, but I was unable to generate a response. Please try again.';

    return NextResponse.json({ response: aiResponse.trim() });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
