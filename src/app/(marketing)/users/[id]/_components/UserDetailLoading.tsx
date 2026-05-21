"use client";

import { Skeleton } from "@/components/ui/skeleton";

const UserDetailLoading = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <Skeleton className="h-12 w-32" />

      {/* Profile Card */}
      <div className="bg-card border rounded-2xl p-8">
        <div className="flex gap-6 mb-6">
          {/* Avatar */}
          <Skeleton className="size-32 rounded-2xl shrink-0" />

          {/* Text info */}
          <div className="flex-1 space-y-3">
            <Skeleton className="h-10 w-64" />
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-4 w-40" />
          </div>
        </div>
      </div>

      {/* Grid cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-card border rounded-xl p-4">
            <Skeleton className="h-20 w-full" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserDetailLoading;
