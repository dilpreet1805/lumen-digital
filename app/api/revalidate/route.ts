import { revalidatePath } from "next/cache";

export async function POST(request: Request) {
    const secret = new URL(request.url).searchParams.get('secret');

    if(secret !== process.env.REVALIDATE_SECRET) {
        return Response.json({ error: 'Invalid secret' }, { status: 401});
    }

    revalidatePath('/','layout');  // refresh every page on the site
    return Response.json({ revalidated: true });
}