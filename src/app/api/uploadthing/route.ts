import { createRouteHandler } from "uploadthing/next";
import { ourFileRouter } from "./core";

// Esto genera automáticamente los handlers GET y POST
// que UploadThing usa para subir archivos.
export const { GET, POST } = createRouteHandler({
  router: ourFileRouter,
  config: {
    // Puedes añadir CORS u otras configs si lo quieres más adelante
  },
});
