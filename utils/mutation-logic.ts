// utils/mutation-logic.ts
"use server";

import z from "zod";
import { fileSchema } from "./zodschema";
import { RequireUser } from "./requireUser";
import prisma from "@/lib/db";

export async function submitFile(data: z.infer<typeof fileSchema>) {
  const user = await RequireUser();
  const validated = fileSchema.parse(data);

  return {
    fileUrl: validated.file,
    userId: user.id,
  };
}

export async function AddToDB(data: z.infer<typeof fileSchema>) {
  const user = await RequireUser();
  const validateData = fileSchema.parse(data);

  await prisma.labFileModel.create({
    data: {
      userKindeId: user.id,
      file: validateData.file,
    },
  });
}
