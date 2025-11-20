import { auth } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId)
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json();
  const { photos, three_sentences, description, list_likes } = body;

  if (
    !photos?.length ||
    !three_sentences?.length ||
    !description ||
    !list_likes?.length
  ) {
    return NextResponse.json({ error: 'Campos incompletos' }, { status: 400 });
  }

  const user = await db.user.update({
    where: { clerk_id: userId },
    data: {
      photos: photos.map((p: any) => p.url), // guardas solo las URLs
      three_sentences,
      description,
      list_likes,
      onboardingComplete: true,
    },
  });

  return NextResponse.json({ success: true, user });
}
