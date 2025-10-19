"use client";

import { useConvexAuth } from "convex/react";
import { DistroCardSkeleton } from "@/components/skeletons/distro-card-skeleton";
import { DistroGrid } from "./_components/distro-grid";
import { PageShell } from "@/components/page-shell";
import Link from "next/link";

export default function HomePage() {
  const { isLoading } = useConvexAuth();

  if (isLoading) {
    return (
      <PageShell
        title="Bounties"
        description="Loading available bounties..."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <DistroCardSkeleton key={i} />
          ))}
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell
      title="Bounties"
      description={
        <span>
          Upvote the distro you'd like to see improved. Interested in earning rewards?{" "}
          <Link
            href="/submissions"
            className="font-semibold underline hover:text-primary"
          >
            Submit your bounty solution
          </Link>
        </span>
      }
    >
      <DistroGrid />
    </PageShell>
  );
}
