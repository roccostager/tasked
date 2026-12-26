import type { Session } from "@/lib/auth";
import { Link } from "@tanstack/react-router";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuGroup, DropdownMenuLabel } from "@tasked/ui/components/ui/dropdown-menu";
import { Separator } from "@tasked/ui/components/ui/separator";
import { Settings } from "lucide-react";

interface Props { session: Session };
function ProfileMenu({ session }: Props) {

  return <DropdownMenu>
    <DropdownMenuTrigger>
      <div className="size-8 bg-red-500 rounded-full flex justify-center items-center m-1">
        <p className="font-bold text-lg">{session.user.name[0].toUpperCase()}</p>
      </div >
    </DropdownMenuTrigger>
    <DropdownMenuContent className="w-80 flex flex-col gap-4 p-2 rounded-sm">
      <DropdownMenuGroup className="flex flex-col gap-2 p-1">
        <DropdownMenuLabel className="p-0 flex flex-col gap-2 text-foreground">
          <p className="font-bold text-muted-foreground capitalize text-sm">Account</p>
          <div className="flex items-center gap-2">
            <div className="size-8 bg-red-500 rounded-full flex justify-center items-center">
              <p className="font-bold text-lg">{session.user.name[0].toUpperCase()}</p>
            </div>
            <div className="flex flex-col gap-0">
              <p className="text-lg/4 font-bold">{session.user.name}</p>
              <p className="text-sm">{session.user.email}</p>
            </div>
          </div>
        </DropdownMenuLabel>
      </DropdownMenuGroup>
      <Separator />
      <DropdownMenuGroup>
        <DropdownMenuLabel className="font-bold text-muted-foreground capitalize text-sm p-0">General</DropdownMenuLabel>
        <DropdownMenuItem className="px-1" render={<Link to="/profile/settings" />}><Settings /> Settings</DropdownMenuItem>
      </DropdownMenuGroup>
    </DropdownMenuContent>
  </DropdownMenu >
}

export { ProfileMenu };