"use client";

import { useConvexAuth, useQuery } from "convex/react";
import { api } from "@bounty/backend/convex/_generated/api";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, LogOut } from "lucide-react";
import { LoginDialog } from "./login-dialog";
import { useState } from "react";
import { Spinner } from "@/components/ui/spinner";

export function UserMenu() {
  const auth = useConvexAuth();
  const [loginDialogOpen, setLoginDialogOpen] = useState(false);

  // Check if auth is still loading
  const isLoading = !("isAuthenticated" in auth);
  const isAuthenticated = auth.isAuthenticated ?? false;

  const user = useQuery(api.auth.getCurrentUser, isAuthenticated ? {} : "skip");

  if (isLoading) {
    return (
      <Button variant="ghost" size="icon" disabled>
        <Spinner />
      </Button>
    );
  }

  if (!isAuthenticated) {
    return (
      <>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setLoginDialogOpen(true)}
        >
          <User className="h-5 w-5" />
        </Button>
        <LoginDialog open={loginDialogOpen} onOpenChange={setLoginDialogOpen} />
      </>
    );
  }

  const userInitial = user?.name?.charAt(0).toUpperCase() || "U";
  const userImage = user?.image || undefined;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Avatar className="h-8 w-8">
            {userImage && <AvatarImage src={userImage} alt={user?.name || "User"} />}
            <AvatarFallback>{userInitial}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem disabled>
          <span className="text-sm">{user?.name || "User"}</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Button variant="ghost" onClick={() => authClient.signOut()}>
            <LogOut className="mr-2 h-4 w-4" />
            <span>Sign Out</span>
          </Button>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
