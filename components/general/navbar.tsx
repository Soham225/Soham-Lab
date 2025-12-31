import Link from "next/link";
import {
  RegisterLink,
  LoginLink,
  LogoutLink,
} from "@kinde-oss/kinde-auth-nextjs/components";
import { buttonVariants } from "../ui/button";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { ThemeToggle } from "./themetoggle";
import { UserProfile } from "./userdropdown";

export async function Navbar() {
  const { getUser } = getKindeServerSession();

  const user = await getUser();

  return (
    <div className="flex justify-between items-center gap-4">
      <Link href="/">
        <h1 className=" font-bold text-xl sm:text-3xl md:pl-3">
          Neon<span className="text-primary">Lab</span>
        </h1>
      </Link>

      <div className="hidden md:flex justify-center gap-8">
        <Link href={"/"} className={buttonVariants({ variant: "secondary" })}>
          Home
        </Link>
        <Link
          href={"/dashboard"}
          className={buttonVariants({ variant: "secondary" })}
        >
          Dashboard
        </Link>
        <Link
          href={"/upload-history"}
          className={buttonVariants({ variant: "secondary" })}
        >
          History
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <ThemeToggle />
        {user ? (
          <div className="flex items-center gap-4">
            <LogoutLink
              className={buttonVariants({ size: "sm", variant: "outline" })}
            >
              Log out
            </LogoutLink>
            <UserProfile
              email={user.email as string}
              first_name={user.given_name as string}
              last_name={user.family_name as string}
              image={user.picture as string}
            />
          </div>
        ) : (
          <>
            <LoginLink
              className={buttonVariants({ size: "sm", variant: "outline" })}
            >
              <span>Sign in</span>
            </LoginLink>
            <RegisterLink
              className={buttonVariants({ size: "sm", variant: "outline" })}
            >
              <span>Sign Up</span>{" "}
            </RegisterLink>
          </>
        )}
      </div>
    </div>
  );
}
