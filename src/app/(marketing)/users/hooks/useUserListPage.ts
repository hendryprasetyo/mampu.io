"use client";

import { useMemo, useState, useEffect, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";

import { useUsers } from "@/api/user/get";
import { useDebounce } from "@/hooks/useDebounce";

type SortOrder = "asc" | "desc" | null;

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 5;

const clampMin = (value: number, min: number) =>
  Number.isNaN(value) || value < min ? min : Math.floor(value);

export default function useUserListPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const rawPage = searchParams.get("page");
  const rawLimit = searchParams.get("limit");

  const parsedPage = Number(rawPage);
  const parsedLimit = Number(rawLimit);

  const safePage = clampMin(parsedPage, DEFAULT_PAGE);
  const safeLimit = clampMin(parsedLimit, DEFAULT_LIMIT);

  const isPageInvalid =
    rawPage !== null && (Number.isNaN(parsedPage) || parsedPage < 1);

  const isLimitInvalid =
    rawLimit !== null && (Number.isNaN(parsedLimit) || parsedLimit < 1);

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [sortOrder, setSortOrder] = useState<SortOrder>(
    (searchParams.get("sort") as SortOrder) || null,
  );

  const page = safePage;
  const limit = safeLimit;

  const debouncedSearch = useDebounce(search, 400);

  const {
    data: users = [],
    isLoading,
    isError,
    isRefetching,
    refetch,
  } = useUsers({});

  const isFirstRender = useRef(true);

  useEffect(() => {
    if (!isPageInvalid && !isLimitInvalid) return;

    const params = new URLSearchParams(searchParams.toString());

    params.set("page", String(safePage));
    params.set("limit", String(safeLimit));

    router.replace(`?${params.toString()}`, { scroll: false });
  }, [
    isPageInvalid,
    isLimitInvalid,
    safePage,
    safeLimit,
    router,
    searchParams,
  ]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const params = new URLSearchParams();

    if (debouncedSearch.trim()) params.set("search", debouncedSearch);
    if (sortOrder) params.set("sort", sortOrder);

    params.set("page", String(page));
    params.set("limit", String(limit));

    router.push(`?${params.toString()}`, { scroll: false });
  }, [debouncedSearch, sortOrder, page, limit, router]);

  const filteredUsers = useMemo(() => {
    if (!debouncedSearch.trim()) return users;

    const keyword = debouncedSearch.toLowerCase();

    return users.filter((user) =>
      [user.name, user.email].some((v) => v.toLowerCase().includes(keyword)),
    );
  }, [users, debouncedSearch]);

  const sortedUsers = useMemo(() => {
    if (!sortOrder) return filteredUsers;

    const sorted = [...filteredUsers];

    sorted.sort((a, b) => {
      const aName = a.name.toLowerCase();
      const bName = b.name.toLowerCase();

      return sortOrder === "asc"
        ? aName.localeCompare(bName)
        : bName.localeCompare(aName);
    });

    return sorted;
  }, [filteredUsers, sortOrder]);

  const paginatedUsers = useMemo(() => {
    const start = (page - 1) * limit;
    const end = start + limit;

    return sortedUsers.slice(start, end);
  }, [sortedUsers, page, limit]);

  const totalPages = Math.ceil(sortedUsers.length / limit);

  const handleSort = () => {
    if (sortOrder === null) setSortOrder("asc");
    else if (sortOrder === "asc") setSortOrder("desc");
    else setSortOrder(null);
  };

  const handlePageChange = (newPage: number) => {
    const safe = Math.max(1, Math.floor(newPage));
    const clamped = Math.min(safe, totalPages || 1);

    // update URL only (no local state needed)
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(clamped));

    router.push(`?${params.toString()}`, { scroll: false });
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);

    const params = new URLSearchParams(searchParams.toString());
    params.set("page", "1");

    router.push(`?${params.toString()}`, { scroll: false });
  };

  const getSortIcon = () => {
    if (!sortOrder) return "default";
    return sortOrder === "asc" ? "asc" : "desc";
  };

  return {
    users,
    isLoading,
    isError,
    isRefetching,
    refetch,

    search,
    debouncedSearch,
    setSearch,
    handleSearchChange,

    sortOrder,
    handleSort,
    getSortIcon,

    page,
    limit,
    totalPages,
    handlePageChange,

    paginatedUsers,
  };
}
