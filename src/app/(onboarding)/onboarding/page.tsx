import Onboarding from "./components/Onboarding/Onboarding"
import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function OnboardingPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const user = await db.persona.findUnique({
    where: { clerk_id: userId! },
  });

  if (!user) redirect("/sign-in");

  if (user.onboardingComplete === true) {
    redirect("/dashboard");
  }

  // si llega aquí, significa que el usuario SÍ necesita hacer onboarding
  return <Onboarding />;
}
