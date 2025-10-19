import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function DistroCardSkeleton() {
  return (
    <Card className="w-full">
      <CardHeader className="gap-2">
        <div className="flex items-center justify-between gap-2">
          <Skeleton className="h-6 w-24 rounded-full" />
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
        <Skeleton className="h-7 w-3/4" />
      </CardHeader>
      <CardContent className="gap-4 space-y-4">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />

        <div className="space-y-2 pt-4">
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-4 w-1/2" />
        </div>

        <div className="space-y-2">
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-4 w-1/3" />
        </div>

        <Skeleton className="h-9 w-full rounded-md" />
      </CardContent>
      <CardFooter className="gap-2">
        <Skeleton className="h-5 w-12" />
        <Skeleton className="h-9 w-24" />
      </CardFooter>
    </Card>
  );
}
