"use client";

import { Skeleton } from "@/components/ui/skeleton";

export const UserLoading = () => {
  return (
    <>
      {/* Mobile Skeleton */}
      <div className="grid gap-4 md:hidden">
        {Array.from({ length: 6 }).map((_, index) => (
          <MobileCardSkeleton key={index} />
        ))}
      </div>

      {/* Desktop Skeleton */}
      <div className="hidden md:block">
        <DesktopTableSkeleton />
      </div>
    </>
  );
};

const MobileCardSkeleton = () => {
  return (
    <div className="rounded-xl border bg-background p-4">
      <div className="space-y-4">
        {/* Header */}
        <div className="space-y-2">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-4 w-24" />
        </div>

        {/* Contact */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Skeleton className="h-4 w-4 rounded-full" />
            <Skeleton className="h-4 w-full max-w-55" />
          </div>

          <div className="flex items-center gap-2">
            <Skeleton className="h-4 w-4 rounded-full" />
            <Skeleton className="h-4 w-32" />
          </div>
        </div>
      </div>
    </div>
  );
};

const DesktopTableSkeleton = () => {
  return (
    <div className="overflow-hidden rounded-xl border">
      {/* Header */}
      <div className="border-b bg-muted/50 px-6 py-4">
        <div className="grid grid-cols-4 gap-4">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-20" />
        </div>
      </div>

      {/* Rows */}
      <div className="divide-y">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="grid grid-cols-4 gap-4 px-6 py-5">
            {/* Name */}
            <div className="space-y-2">
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-3 w-20" />
            </div>

            {/* Email */}
            <Skeleton className="h-4 w-48" />

            {/* Website */}
            <Skeleton className="h-4 w-28" />

            {/* Activity */}
            <div className="flex gap-2">
              <Skeleton className="h-6 w-20 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
