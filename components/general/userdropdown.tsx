import { ChevronDown, History, LayoutDashboard, User } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import Link from "next/link";

interface iAppProps {
  first_name: string;
  last_name: string;
  email: string;
  image: string;
}

export function UserProfile({
  email,
  first_name,
  last_name,
  image,
}: iAppProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant={"ghost"}
          className="h-auto hover:bg-card rounded-xl p-1 bg-transparent flex items-center gap-2"
        >
          <Avatar>
            <AvatarImage src={image} alt="profile image" />
            <AvatarFallback>{first_name.charAt(0)}</AvatarFallback>
          </Avatar>
          <ChevronDown size={16} strokeWidth={2} className="opacity-60" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="mt-2">
        <DropdownMenuLabel className="flex items-center gap-2">
          <span className="rounded-full bg-primary/80 p-2 mr-1">
            {" "}
            <User size={16} />{" "}
          </span>
          <span className="text-sm font-medium text-foreground">
            {first_name ? first_name : ""}
          </span>
          <span className="text-sm font-medium text-foreground">
            {last_name ? last_name : ""}
          </span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>
          <span className="text-sm font-medium text-foreground">{email}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="md:hidden" />
        <DropdownMenuGroup className="md:hidden">
          <DropdownMenuItem asChild>
            <Link href={"/dashboard"}>
              <span>
                <LayoutDashboard size={16} />{" "}
              </span>{" "}
              <span>Dashboard</span>{" "}
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href={"/upload-history"}>
              <span>
                <History size={16} />
              </span>
              <span>History</span>
            </Link>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
