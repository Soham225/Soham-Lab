"use server";

import prisma from "@/lib/db";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";

export async function SyncUserInDB() {
  const { getUser } = getKindeServerSession();
  const user = await getUser();

  if (!user) return null;

  const dbUser = await prisma.user.upsert({
    where: { kindeId: user.id },
    update: {},
    create: {
      kindeId: user.id as string,
      email: user.email as string,
      firstName: user.given_name as string,
      lastName: user.family_name as string,
      image: user.picture as string,
    },
  });

  return dbUser;
}
