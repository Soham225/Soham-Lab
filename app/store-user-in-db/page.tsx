import { SyncUserInDB } from "@/utils/sync-user";
import { redirect } from "next/navigation";

export default async function StoreUserInDB() {
  await SyncUserInDB();
  return redirect("/dashboard");
}
