import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
      <div className="col-span-1">
        <Skeleton className="h-[200px] w-full rounded-md" />
      </div>
      <div className="col-span-2 space-y-2">
        <Skeleton className="h-[80px] w-full" />
        <Skeleton className="h-[300px] w-full" />
      </div>
    </div>
  );
}
