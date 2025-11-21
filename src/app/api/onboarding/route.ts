import { currentUser } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(req: Request) {
  const user = await currentUser();
  const userId = user?.id;

  if (!userId || !user)
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json();
  const {
    // photos,
    three_sentences,
    description,
    list_likes,
    name,
    lastName,
    department,
    gender,
    TypeUser,
    year_old,
  } = body;
  const year_olNumber = Number(year_old)
  if (Number.isNaN(year_olNumber) || year_olNumber < 14 || year_olNumber > 50) {
    throw new Error("Invalid age")
  }

  // Validación básica
  if (
    // !Array.isArray(photos) ||
    !Array.isArray(three_sentences) ||
    !Array.isArray(list_likes) ||
    !description
  ) {
    return NextResponse.json({ error: 'Campos incompletos' }, { status: 400 });
  }

  // Asegurar que "Persona" existe; si no, crearla
  const existing = await db.persona.findUnique({
    where: { clerk_id: userId },
  });

  // const safePhotos = photos.map((p: string) => p); // ya es string[], no p.url

  const userEmail = user.emailAddresses[0].emailAddress;

  const dataPersona = {
    // photos: safePhotos,
    three_sentences,
    description,
    list_likes,
    name,
    lastName,
    gender,
    department,
    TypeUser,
    year_old,
    email: userEmail,
    onboardingComplete: true,
  };

  const userCreated = existing
    ? await db.persona.update({
      where: { clerk_id: userId },
      data: dataPersona,
    })
    : await db.persona.create({
      data: {
        ...dataPersona,
        clerk_id: userId,
      },
    });

  return NextResponse.json({ success: true, userCreated });
}
