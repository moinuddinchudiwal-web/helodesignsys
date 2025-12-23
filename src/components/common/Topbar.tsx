"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LogOut, Menu } from "lucide-react";
import { usePathname } from "next/navigation";

export function Topbar() {
  const pathname = usePathname();
  const title = pathname.split("/").filter(Boolean)[0];

  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-4">
      <div className="flex items-center gap-3 md:hidden">
        <Button size="icon" variant="ghost">
          <Menu className="h-5 w-5" />
        </Button>
        <span className="font-medium">Admin Panel</span>
      </div>

      <h1 className="text-xl font-semibold capitalize">{title ? title : "Dashboard"}</h1>

      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <button className="ml-auto flex items-center rounded-full outline-none">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuNhTZJTtkR6b-ADMhmzPvVwaLuLdz273wvQ&s"
              alt="User avatar"
              width={32}
              height={32}
              className="h-8 w-8 rounded-full object-cover cursor-pointer"
            />
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent className="w-48" align="end">
          <DropdownMenuLabel className="text-sm font-medium">
            My Account
          </DropdownMenuLabel>

          <DropdownMenuGroup>
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Change password</DropdownMenuItem>
          </DropdownMenuGroup>

          <DropdownMenuSeparator />

          <DropdownMenuItem className="text-red-600 focus:text-red-600 focus:bg-red-50">
            <LogOut className="mr-2 h-4 w-4 focus:text-red-600 focus:bg-red-50 " />
            Logout
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
