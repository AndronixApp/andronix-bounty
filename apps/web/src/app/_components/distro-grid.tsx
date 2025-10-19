"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { api } from "@bounty/backend/convex/_generated/api";
import { useQuery, useMutation, useConvexAuth } from "convex/react";
import type { Id } from "@bounty/backend/convex/_generated/dataModel";
import {
  Dialog,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ArrowUp } from "lucide-react";
import { H3, Muted, P } from "@/components/ui/typography";
import { ViewDistroDialog } from "./viewDistroDialog";
import { DistroCardSkeleton } from "@/components/skeletons/distro-card-skeleton";
import { LoginDialog } from "@/components/auth/login-dialog";

export function DistroGrid() {
  const [selectedDistroId, setSelectedDistroId] = useState<string | null>(null);
  const [loginDialogOpen, setLoginDialogOpen] = useState(false);
  const { isAuthenticated } = useConvexAuth();

  // ✅ Hooks are always called here (not conditionally)
  const distros = useQuery(api.distro.getAllDistrosWithUserUpvotes, {});
  const upvoteToggle = useMutation(api.upvote.toggleUpvoteDistro);

  const handleUpvote = (distroId: string) => {
    if (!isAuthenticated) {
      setLoginDialogOpen(true);
      return;
    }
    upvoteToggle({ distroId: distroId as Id<"distro"> });
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {!distros
          ? [1, 2, 3, 4, 5, 6].map((i) => (
              <DistroCardSkeleton key={i} />
            ))
          : distros.map((distro) => (
              <Dialog
                key={distro._id}
                open={selectedDistroId === distro._id}
                onOpenChange={(open) => {
                  setSelectedDistroId(open ? distro._id : null);
                }}
              >
                <DialogTrigger asChild>
                  <Card className="relative cursor-pointer hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <CardTitle>{distro.name}</CardTitle>
                      <CardDescription>{distro.description}</CardDescription>
                      <CardAction>
                        <Badge className="capitalize">{distro.status}</Badge>
                      </CardAction>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-col gap-2">
                        <div className="flex justify-between items-center gap-3 flex-wrap">
                          <div>
                            <P>Current Bounty</P>
                            <H3>$ {distro.currentBountyAmount.toString()}</H3>
                          </div>
                          <div>
                            <P>Current Version</P>
                            <Badge variant={"outline"}>
                              {distro.currentVersion.toString()}
                            </Badge>
                          </div>
                          <div>
                            <P>Target Version</P>
                            <Badge variant={"secondary"}>
                              {distro.targetVersion.toString()}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="">
                      <div className="inline-flex w-fit -space-x-px rounded-md shadow-xs rtl:space-x-reverse">
                        <Button
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleUpvote(distro._id);
                          }}
                          className={cn(
                            "group w-34 justify-start gap-3 overflow-hidden rounded-none rounded-l-md shadow-none transition-all duration-200 not-hover:w-18 hover:bg-sky-500/10 hover:text-sky-500 focus-visible:z-10 dark:hover:bg-sky-400/10 dark:hover:text-sky-400",
                            distro.upvoted
                              ? "bg-sky-500/10 text-sky-500 dark:bg-sky-400/10 dark:text-sky-400"
                              : "hover:bg-sky-500/10 hover:text-sky-500 focus-visible:z-10 dark:hover:bg-sky-400/10 dark:hover:text-sky-400"
                          )}
                        >
                          <ArrowUp />
                          <Muted className="mr-3">
                            {distro.upvoteCount.toString()}
                          </Muted>
                          Upvote
                        </Button>
                      </div>
                    </CardFooter>
                  </Card>
                </DialogTrigger>

                <ViewDistroDialog distroId={distro._id} />
              </Dialog>
            ))}
      </div>
      <LoginDialog open={loginDialogOpen} onOpenChange={setLoginDialogOpen} />
    </>
  );
}
