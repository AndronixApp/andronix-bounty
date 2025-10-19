"use client";

import { useQuery } from "convex/react";
import { api } from "@bounty/backend/convex/_generated/api";
import { useConvexAuth } from "convex/react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { SubmissionCard } from "./_components/submission-card";
import { SubmissionCardSkeleton } from "@/components/skeletons/submission-card-skeleton";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import Link from "next/link";
import { Plus } from "lucide-react";
import { PageShell } from "@/components/page-shell";

export default function SubmissionsPage() {
  const { isLoading, isAuthenticated } = useConvexAuth();

  if (isLoading) {
    return (
      <PageShell
        title="Submissions"
        description="Track your bounty submissions and view all community work"
      >
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <SubmissionCardSkeleton key={i} />
          ))}
        </div>
      </PageShell>
    );
  }

  if (!isAuthenticated) {
    return (
      <PageShell
        title="Submissions"
        description="Please sign in to view submissions"
      />
    );
  }

  return (
    <PageShell
      title="Submissions"
      description="Track your bounty submissions and view all community work"
      titleChildren={
        <Button asChild>
          <Link href="/submit">
            <Plus className="mr-2 h-4 w-4" />
            New Submission
          </Link>
        </Button>
      }
    >
      <SubmissionTabs />
    </PageShell>
  );
}

function SubmissionTabs() {
  const allSubmissions = useQuery(api.submission.getAllSubmissions, {
    limit: 50,
    offset: 0,
  });
  const userSubmissions = useQuery(api.submission.getSubmissionsByUser, {});

  const allLoading = allSubmissions === undefined;
  const userLoading = userSubmissions === undefined;

  return (
    <Tabs defaultValue="all" className="w-full">
      <TabsList>
        <TabsTrigger value="all">
          All Submissions ({allSubmissions?.total || 0})
        </TabsTrigger>
        <TabsTrigger value="mine">
          My Submissions ({userSubmissions?.length || 0})
        </TabsTrigger>
      </TabsList>

      {/* All Submissions Tab */}
      <TabsContent value="all" className="space-y-4">
        {allLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <SubmissionCardSkeleton key={i} />
            ))}
          </div>
        ) : allSubmissions?.submissions && allSubmissions.submissions.length > 0 ? (
          <div className="space-y-4">
            {allSubmissions.submissions.map((submission) => (
              <SubmissionCard
                key={submission._id}
                submission={submission}
                showUser={true}
              />
            ))}
          </div>
        ) : (
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <Plus className="h-6 w-6" />
              </EmptyMedia>
              <EmptyTitle>No submissions yet</EmptyTitle>
              <EmptyDescription>
                Be the first to contribute and earn a bounty!
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </TabsContent>

      {/* My Submissions Tab */}
      <TabsContent value="mine" className="space-y-4">
        {userLoading ? (
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <SubmissionCardSkeleton key={i} />
            ))}
          </div>
        ) : userSubmissions && userSubmissions.length > 0 ? (
          <div className="space-y-4">
            {userSubmissions.map((submission) => (
              <SubmissionCard
                key={submission._id}
                submission={submission}
                showUser={false}
              />
            ))}
          </div>
        ) : (
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <Plus className="h-6 w-6" />
              </EmptyMedia>
              <EmptyTitle>No submissions yet</EmptyTitle>
              <EmptyDescription>
                Start your first bounty contribution to earn rewards
              </EmptyDescription>
            </EmptyHeader>
            <Button asChild>
              <Link href="/submit">
                <Plus className="mr-2 h-4 w-4" />
                Create Your First Submission
              </Link>
            </Button>
          </Empty>
        )}
      </TabsContent>
    </Tabs>
  );
}
