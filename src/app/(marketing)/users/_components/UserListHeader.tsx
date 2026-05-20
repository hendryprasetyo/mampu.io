"use client";

import { Search, Loader2, ArrowLeft } from "lucide-react";

import { Input } from "@/components/ui/input";
import Link from "next/link";

interface UserListHeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
  isRefetching: boolean;
  isLoading: boolean;
}

export const UserListHeader = ({
  search,
  onSearchChange,
  isRefetching,
  isLoading,
}: UserListHeaderProps) => {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <nav className="w-max flex flex-col lg:flex-row gap-4 justify-center items-start lg:items-start">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted transition-colors text-sm font-medium group"
        >
          <ArrowLeft className="size-4" />
          Back to Home
        </Link>
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">Users</h1>

          <p className="text-sm text-muted-foreground">
            Manage users and monitor operational activity.
          </p>
        </div>
      </nav>
      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {/* Search */}
        <div className="relative w-full sm:w-[320px]">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            disabled={isLoading || isRefetching}
            value={search}
            placeholder="Search by name or email..."
            onChange={(event) => onSearchChange(event.target.value)}
            className="pl-9 pr-9"
          />

          {isRefetching && (
            <Loader2 className="absolute right-3 top-1/2 size-4 -translate-y-1/2 animate-spin text-muted-foreground" />
          )}
        </div>
      </div>
    </div>
  );
};
