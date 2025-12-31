import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <Card className="space-y-4">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">
          <Skeleton className="h-6 w-40" />
        </CardTitle>
        <CardDescription className="font-semibold">
          <Skeleton className="h-4 w-64" />
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="flex flex-col gap-4">
          {/* Table Header Skeleton */}
          <div className="grid grid-cols-3 gap-4">
            <Skeleton className="h-5 w-20" />
            <Skeleton className="h-5 w-10" />
            <Skeleton className="h-5 w-14" />
          </div>

          {/* Table Rows Skeleton */}
          {[...Array(4)].map((_, i) => (
            <div key={i} className="grid grid-cols-3 items-center gap-4">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-8 w-8 rounded" />
              <Skeleton className="h-8 w-20 rounded" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
