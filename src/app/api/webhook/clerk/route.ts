import { Webhook } from 'svix';
import { headers } from 'next/headers';
import { db } from '@/lib/db';

export async function POST(req: Request) {
  console.log('📩 Webhook recibido!');

  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;
  if (!WEBHOOK_SECRET) {
    console.error('Missing CLERK_WEBHOOK_SECRET');
    return new Response('Server misconfigured', { status: 500 });
  }

  // 👇 Next.js 15: headers() ahora es asíncrono
  const headerPayload = await headers();
  const svix_id = headerPayload.get('svix-id');
  const svix_timestamp = headerPayload.get('svix-timestamp');
  const svix_signature = headerPayload.get('svix-signature');

  if (!svix_id || !svix_timestamp || !svix_signature) {
    console.log(
      '❌ Falta encabezado svix-* (probando desde curl o Clerk mal configurado)',
    );
    return new Response('Missing svix headers', { status: 400 });
  }

  const body = await req.text();
  const wh = new Webhook(WEBHOOK_SECRET);

  let evt: any;
  try {
    evt = wh.verify(body, {
      'svix-id': svix_id,
      'svix-timestamp': svix_timestamp,
      'svix-signature': svix_signature,
    });
  } catch (err) {
    console.error('❌ Error verificando webhook:', err);
    return new Response('Invalid signature', { status: 400 });
  }

  if (evt.type === 'user.created') {
    const user = evt.data;
    const email = user.email_addresses?.[0]?.email_address ?? 'unknown';
    try {
      await db.persona.create({
        data: {
          clerk_id: user.id,
          name: user.firstName,
          email,
          photos: [],
          three_sentences: [],
          description: '',
          list_likes: [],
          department: '',
          TypeUser: 'STUDENT',
        },
      });
      console.log('🎉 Usuario guardado:', email);
    } catch (err) {
      console.error('🚨 Error al guardar en BD:', err);
    }
  }

  return new Response('ok', { status: 200 });
}
