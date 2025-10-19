import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { P, Muted, H4 } from "@/components/ui/typography";
import type { Doc } from "@bounty/backend/convex/_generated/dataModel";
import { formatDistanceToNow } from "date-fns";
import { ExternalLink } from "lucide-react";

interface SubmissionCardProps {
  submission: Doc<"submission"> & { distro: Doc<"distro"> | null };
  showUser?: boolean;
}

export function SubmissionCard({
  submission,
  showUser = false,
}: SubmissionCardProps) {
  const statusColor = {
    pending: "bg-yellow-500/20 text-yellow-700 dark:text-yellow-400",
    under_review: "bg-blue-500/20 text-blue-700 dark:text-blue-400",
    approved: "bg-green-500/20 text-green-700 dark:text-green-400",
    rejected: "bg-red-500/20 text-red-700 dark:text-red-400",
    paid: "bg-purple-500/20 text-purple-700 dark:text-purple-400",
  };

  return (
    <Card className="w-full hover:shadow-md transition-shadow">
      <CardHeader className="space-y-2">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <H4 className="text-base">
              {submission.distro?.name || "Unknown Distro"}
            </H4>
            {showUser && (
              <Muted>{submission.userName || "Anonymous"}</Muted>
            )}
          </div>
          <Badge className={statusColor[submission.status]}>
            {submission.status.replace("_", " ")}
          </Badge>
        </div>
        <Muted className="text-xs">
          Submitted {formatDistanceToNow(new Date(submission.submittedAt), { addSuffix: true })}
        </Muted>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* URLs Section */}
        <div className="space-y-2">
          {submission.repoUrl && (
            <div className="flex items-center justify-between">
              <Muted className="text-xs">Repository:</Muted>
              <Button
                variant="ghost"
                size="sm"
                asChild
              >
                <a
                  href={submission.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1"
                >
                  View <ExternalLink className="h-3 w-3" />
                </a>
              </Button>
            </div>
          )}
          {submission.prUrl && (
            <div className="flex items-center justify-between">
              <Muted className="text-xs">Pull Request:</Muted>
              <Button
                variant="ghost"
                size="sm"
                asChild
              >
                <a
                  href={submission.prUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1"
                >
                  View <ExternalLink className="h-3 w-3" />
                </a>
              </Button>
            </div>
          )}
        </div>

        {/* Review Notes */}
        {submission.reviewNotes && (
          <div className="pt-2 border-t">
            <Muted className="text-xs font-semibold mb-1">Review Notes:</Muted>
            <P className="text-xs text-muted-foreground">{submission.reviewNotes}</P>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
