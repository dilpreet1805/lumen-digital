import { buildClient } from "@datocms/cma-client-node";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request:Request) {
    const body = await request.json().catch(() => null);

    const name = String(body?.name ?? '').trim();
    const email = String(body?.email ?? '').trim();
    const message = String(body?.message ?? '').trim();
    const honeypot = String(body?.company ?? '');

    // Bots fill every field, including the hidden one; real people never see it

    if(honeypot) {
        return Response.json({ ok: true });
    }

    if (!name || name.length > 100) {
        return Response.json({ error: 'Please enter your name.' }, { status: 400 });
    }

    if (!EMAIL_PATTERN.test(email)) {
        return Response.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    if (message.length < 10 || message.length > 2000) {
        return Response.json({ error: 'Your message should be 10 to 2,000 characters.' }, { status: 400 });
    }

    try {
        const client = buildClient({ apiToken: process.env.DATOCMS_CMA_TOKEN ?? '' });
        await client.items.create({
            item_type: { type: 'item_type', id: process.env.DATOCMS_CONTACT_MODEL_ID ?? '' },
            name,
            email,
            message,
        });
        return Response.json({ ok: true }, { status: 201 });
    } catch(error) {
        console.error('Could not save contact submission:', error);
        return Response.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
    }
}