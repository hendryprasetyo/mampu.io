"use client";

import { Skeleton } from "@/components/ui/skeleton";

const TodosLoading = () => {
  return (
    <div className="rounded-xl border bg-card p-6">
      <Skeleton className="mb-4 h-6 w-24" />
      <div className="space-y-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-12 w-full rounded" />
        ))}
      </div>
    </div>
  );
};

export default TodosLoading;
