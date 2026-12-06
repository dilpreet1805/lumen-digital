const corsHeaders = {
    'Access-Control-Allow-Origin':process.env.PLUGIN_ORIGIN ?? '',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
};

// The browser sends this "preflight" check before the real POST
export async function OPTIONS(){
    return new Response(null,{ status:204, headers: corsHeaders });
}

export async function POST(request: Request) {
    // 1. Read and validate the input
    const body = await request.json().catch(() => null);
    const title = String(body?.title ?? '').trim();
    const content = String(body?.content ?? '').slice(0, 4000);

    if(!title && !content) {
        return Response.json({ error: 'Send a title or some content.' }, { status: 400, headers: corsHeaders });
    }

    // 2. Ask Claude Haiku for SEO metadata
    const aiResponse = await fetch('https://api.anthropic.com/v1/messages',{
        method: 'POST',
        headers: {
            'x-api-key': process.env.ANTHROPIC_API_KEY ?? '',
            'anthropic-version': '2023-06-01',
            'content-type': 'application/json',
        },

        body: JSON.stringify({
            model: 'claude-haiku-5-5',
            max_tokens: 300,
            system:
                'You write SEO metadata for blog posts. Reply with only a JSON object and nothing else: ' +
                '{"title": string, "description": string}. The title must be 60 characters or fewer, ' +
                'the description 155 characters or fewer. Plain text, no emojis, no quotation marks inside the values.',
            messages: [{ role: 'user', content: `Post title: ${title}\n\nPost content:\n${content}` }],
        }),
    });

    if (!aiResponse.ok) {
        const errorText = await aiResponse.text();
        console.error('Claude API error:', aiResponse.status, errorText);
        return Response.json({ error: 'The AI request failed.' }, { status: 502, headers: corsHeaders });
    }

    // 3. Pull the JSON out of Claude's reply and enforce the limits
    try {
        const data = await aiResponse.json();
        const text: string = data.content?.[0]?.text ?? '';
        const jsonText = text.match(/\{[\s\S]*\}/)?.[0] ?? '';
        const seo = JSON.parse(jsonText);

        return Response.json(
            {
                title: String(seo.title).slice(0,60),
                description: String(seo.description).slice(0,155),
            },
            { headers: corsHeaders },
        );
    } catch(error) {
        console.error('Could not parse the AI reply:', error);
        return Response.json(
            { error: 'The AI returned an unexpected format.' },
            { status: 502, headers: corsHeaders },
        );
    }
}