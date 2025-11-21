
import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";

const f = createUploadthing();

export const ourFileRouter = {
  photosUploader: f({
    image: {
      maxFileSize: "4MB",
      maxFileCount: 5, // <-- varias fotos
    },
  })
    .middleware(async () => {
      const { userId } = await auth();
      if (!userId) throw new UploadThingError("Unauthorized");

      const user = await db.persona.findUnique({
        where: { clerk_id: userId },
      });

      if (!user) throw new UploadThingError("User not found");

      return { userId: user.id };
    })

    .onUploadComplete(async ({ metadata, file }) => {
      await db.persona.update({
        where: { id: metadata.userId },
        data: {
          photos: {
            push: file.ufsUrl,  // <-- agrega un valor al array sin reemplazarlo
          },
        },
      });

      return { url: file.ufsUrl };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
