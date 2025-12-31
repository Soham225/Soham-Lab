"use client";

import { CardComponent } from "@/components/general/cardcomponent";
import DashboardSkeleton from "@/components/general/dashSkeleton";
import { SummaryBox } from "@/components/general/summary-box";
import { useKindeBrowserClient } from "@kinde-oss/kinde-auth-nextjs";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Dash() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useKindeBrowserClient();

  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/api/auth/login");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  if (!isAuthenticated) {
    return <DashboardSkeleton />; // redirecting...
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
      <div className="col-span-1">
        <CardComponent setSummary={setSummary} setLoading={setLoading} />
      </div>
      <div className="col-span-2">
        <SummaryBox summary={summary} loading={loading} />
      </div>
    </div>
  );
}
