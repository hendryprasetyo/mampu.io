"use client";

import { Skeleton } from "@/components/ui/skeleton";

const PostsLoading = () => {
  return (
    <div className="bg-card border rounded-xl p-6">
      {/* Title */}
      <Skeleton className="h-6 w-24 mb-4" />

      {/* List */}
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="border rounded-lg p-4">
            <Skeleton className="h-20 w-full" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostsLoading;
