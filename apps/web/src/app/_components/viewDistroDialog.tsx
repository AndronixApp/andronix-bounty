"use client";

import { useQuery } from "convex/react";
import { api } from "@bounty/backend/convex/_generated/api";
import type { Id } from "@bounty/backend/convex/_generated/dataModel";
import {
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Muted, P } from "@/components/ui/typography";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle as CardTitleComponent,
} from "@/components/ui/card";
import { DistroDialogSkeleton } from "@/components/skeletons/distro-dialog-skeleton";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

export const ViewDistroDialog = ({ distroId }: { distroId: string }) => {
  const router = useRouter();
  const distro = useQuery(api.distro.getDistroById, {
    distroId: distroId as Id<"distro">,
  });

  if (!distro) return <DistroDialogSkeleton />;

  const handleSubmitSolution = () => {
    router.push(`/submit?distro=${distroId}`);
  };

  const priorityColor = {
    critical: "bg-red-500/20 text-red-700 dark:text-red-400",
    high: "bg-orange-500/20 text-orange-700 dark:text-orange-400",
    medium: "bg-yellow-500/20 text-yellow-700 dark:text-yellow-400",
    low: "bg-green-500/20 text-green-700 dark:text-green-400",
  };

  const statusColor = {
    open: "bg-blue-500/20 text-blue-700 dark:text-blue-400",
    in_progress: "bg-purple-500/20 text-purple-700 dark:text-purple-400",
    completed: "bg-green-500/20 text-green-700 dark:text-green-400",
    claimed: "bg-yellow-500/20 text-yellow-700 dark:text-yellow-400",
  };

  return (
    <DialogContent className="flex flex-col max-h-[80vh]">
      <DialogHeader className="space-y-3 flex-shrink-0">
        <DialogTitle className="text-2xl">{distro.name}</DialogTitle>
        <DialogDescription className="text-base leading-relaxed">
          {distro.description}
        </DialogDescription>
      </DialogHeader>

      <div className="overflow-y-auto flex-1 space-y-4 py-4">
        {/* Status Badges Card */}
        <div className="flex items-center gap-2 flex-wrap">
          <Badge className={priorityColor[distro.priority]}>
            {distro.priority}
          </Badge>
          <Badge className={statusColor[distro.status]}>
            {distro.status}
          </Badge>
          <Badge variant="outline" className="capitalize">
            {distro.tier}
          </Badge>
          <Badge variant="secondary">{distro.type.replace("_", " ")}</Badge>
        </div>

        {/* Bounty Information Card */}
        <Card>
          <CardHeader>
            <CardTitleComponent className="text-base">
              Bounty Information
            </CardTitleComponent>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between items-center">
              <P className="text-sm">Current Bounty Amount:</P>
              <P className="font-semibold">
                ${distro.currentBountyAmount.toFixed(2)} USD
              </P>
            </div>
            <div className="flex justify-between items-center">
              <P className="text-sm">Base Bounty:</P>
              <P className="font-semibold">
                ${distro.baseBountyAmount.toFixed(2)} USD
              </P>
            </div>
          </CardContent>
        </Card>

        {/* Version Information Card */}
        <Card>
          <CardHeader>
            <CardTitleComponent className="text-base">
              Version Update Path
            </CardTitleComponent>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <Muted className="text-xs">Current Version</Muted>
                <Badge variant="outline" className="text-base mt-1">
                  {distro.currentVersion}
                </Badge>
              </div>
              <ArrowRight className="h-5 w-5 text-muted-foreground flex-shrink-0" />
              <div className="flex-1">
                <Muted className="text-xs">Target Version</Muted>
                <Badge variant="secondary" className="text-base mt-1">
                  {distro.targetVersion}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Details Card */}
        <Card>
          <CardHeader>
            <CardTitleComponent className="text-base">
              Details
            </CardTitleComponent>
          </CardHeader>
          <CardContent className="space-y-3">
            {distro.desktopEnvironment && (
              <div className="flex justify-between items-center py-2 border-b">
                <Muted>Desktop Environment:</Muted>
                <P className="font-medium text-sm">{distro.desktopEnvironment}</P>
              </div>
            )}
            <div className="flex justify-between items-center py-2 border-b">
              <Muted>Support Tier:</Muted>
              <Badge variant="outline" className="capitalize text-xs">
                {distro.tier}
              </Badge>
            </div>
            <div className="flex justify-between items-center py-2 border-b">
              <Muted>Distro Type:</Muted>
              <Badge variant="secondary" className="capitalize text-xs">
                {distro.type.replace("_", " ")}
              </Badge>
            </div>
            <div className="flex justify-between items-center py-2">
              <Muted>Priority Level:</Muted>
              <Badge className={`${priorityColor[distro.priority]} text-xs`}>
                {distro.priority}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Statistics Card */}
        <Card>
          <CardHeader>
            <CardTitleComponent className="text-base">
              Community Activity
            </CardTitleComponent>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Muted className="text-xs">Total Upvotes</Muted>
                <P className="text-2xl font-bold">{distro.upvoteCount}</P>
              </div>
              <div className="space-y-1">
                <Muted className="text-xs">Submissions</Muted>
                <P className="text-2xl font-bold">{distro.submissionCount || 0}</P>
              </div>
            </div>
          </CardContent>
        </Card>

      </div>

      {/* Pinned Action Button */}
      <div className="border-t pt-4 flex-shrink-0">
        <Button
          onClick={handleSubmitSolution}
          className="w-full"
          size="lg"
        >
          Submit Your Solution
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </DialogContent>
  );
};