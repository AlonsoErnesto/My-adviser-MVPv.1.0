export const runtime = "nodejs";

import { auth } from '@clerk/nextjs/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const { userId } = await auth();

    if (!userId) {
      return new Response('Unauthorized', { status: 401 });
    }

    const user = await db.persona.findUnique({
      where: { clerk_id: userId },
    });
    console.log('xxxxxxx', user)
    return Response.json(user);
  } catch (err: any) {
    console.error("API /user ERROR:", err);
    return new Response("Internal Server Error: " + err.message, { status: 500 });
  }
}
