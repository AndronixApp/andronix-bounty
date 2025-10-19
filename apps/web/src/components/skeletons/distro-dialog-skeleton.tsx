import {
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";

export function DistroDialogSkeleton() {
  return (
    <DialogContent className="max-h-[80vh] overflow-y-auto">
      <DialogHeader className="space-y-4">
        <div className="flex items-center gap-2">
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </DialogHeader>

      <div className="space-y-6 py-4">
        {/* Bounty Info Section */}
        <div className="space-y-3">
          <Skeleton className="h-5 w-24" />
          <div className="space-y-2 rounded-lg p-3">
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </div>

        {/* Version Info Section */}
        <div className="space-y-3">
          <Skeleton className="h-5 w-24" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>

        {/* Details Section */}
        <div className="space-y-3">
          <Skeleton className="h-5 w-24" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>

        {/* Stats Section */}
        <div className="space-y-3">
          <Skeleton className="h-5 w-24" />
          <div className="flex gap-4">
            <Skeleton className="h-8 w-1/3 rounded-md" />
            <Skeleton className="h-8 w-1/3 rounded-md" />
          </div>
        </div>
      </div>

      {/* Footer Button */}
      <div className="pt-6">
        <Skeleton className="h-10 w-full rounded-md" />
      </div>
    </DialogContent>
  );
}
