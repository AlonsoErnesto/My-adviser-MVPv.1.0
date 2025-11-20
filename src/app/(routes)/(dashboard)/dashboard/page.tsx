import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import Demo from "./components/demo";

export default async function DashboardPage() {
  const { userId } = await auth();

  const user = await db.persona.findUnique({
    where: { clerk_id: userId! },
  });
  console.log('userxxxx', user?.onboardingComplete)
  // Si no existe en DB o falta completar perfil → onboarding
  if (!user || user.onboardingComplete === false) {
    redirect("/onboarding");
  }

  return (
    <div>
      <Demo />
    </div>
  );
}
