import { industries } from "@/data/industries";
import OnboardingForm from "../onboarding/_components/onboarding-form";
import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";

export default async function ProfilePage() {
  const { userId } = await auth();
  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
  });

  return (
    <main>
      <OnboardingForm industries={industries} initialData={user} />
    </main>
  );
}
