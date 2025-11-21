export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const preferredRegion = "none";


import { Webhook } from "svix";
import { db } from "@/lib/db";
import { WebhookEvent } from "@clerk/nextjs/server";

export async function POST(req: Request) {
  const payload = await req.text()
  const svix_id = req.headers.get("svix-id")!;
  const svix_timestamp = req.headers.get("svix-timestamp")!;
  const svix_signature = req.headers.get("svix-signature")!;

  const wh = new Webhook(process.env.CLERK_WEBHOOK_SECRET!);

  let event;
  try {
    event = wh.verify(payload, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as WebhookEvent;
  } catch (err) {
    return new Response("Invalid signature", { status: 400 });
  }


  if (event.type === "user.created") {
    try {
      const user = event.data;
      let email = user.email_addresses?.[0]?.email_address ?? "";

      if (!email && user.primary_email_address_id) {
        const primary = user.email_addresses?.find(
          (e) => e.id === user.primary_email_address_id
        );
        email = primary?.email_address ?? "";
      }

      await db.persona.create({
        data: {
          clerk_id: user.id,
          name: user.first_name || "",
          lastName: user.last_name || "",
          gender: "Not Specified",
          photos: [],
          three_sentences: [],
          description: "",
          list_likes: [],
          department: "",
          TypeUser: "STUDENT",
          year_old: 0,
          email: email,
        },
      });

    } catch (err) {
      console.error("🚨 Error al guardar en BD:", err);
    }
  }

  return new Response("ok", { status: 200 });
}
