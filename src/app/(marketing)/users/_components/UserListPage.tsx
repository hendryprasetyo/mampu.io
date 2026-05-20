"use client";

import { isEmpty } from "@/lib/utils";
import { ErrorSection } from "@/components/Section/Error";
import { EmptySection } from "@/components/Section/Empty";
import { UserCard } from "./UserCard";
import { UserTable } from "./UserTable";
import { UserLoading } from "./UserLoading";
import { UserListHeader } from "./UserListHeader";
import { Button } from "@/components/ui/button";
import useUserListPage from "../hooks/useUserListPage";

const UserListPage = () => {
  const {
    users,
    isLoading,
    isError,
    isRefetching,
    refetch,

    search,
    debouncedSearch,
    handleSearchChange,

    handleSort,
    getSortIcon,

    page,
    totalPages,
    handlePageChange,

    paginatedUsers,
  } = useUserListPage();

  if (isError) {
    return (
      <ErrorSection
        title="Failed to load users"
        description="An error occurred while fetching users data."
        button={{
          label: "Try Again",
          onClick: () => refetch(),
        }}
      />
    );
  }

  return (
    <section className="space-y-6 w-full">
      {/* Header - Always visible */}
      <UserListHeader
        search={search}
        onSearchChange={handleSearchChange}
        isRefetching={isRefetching}
        isLoading={isLoading}
      />

      {/* Content */}
      {isLoading && <UserLoading />}

      {!isLoading && isEmpty(users) && (
        <EmptySection
          title="No Users Available"
          description="There are currently no users to display."
        />
      )}

      {!isLoading && !isEmpty(users) && (
        <>
          {isEmpty(paginatedUsers) ? (
            <EmptySection
              variant="gray"
              title="No users found"
              description={`No users matched "${debouncedSearch}".`}
            />
          ) : (
            <>
              {/* Mobile */}
              <div className="grid gap-4 md:hidden">
                {paginatedUsers.map((user) => (
                  <UserCard key={user.id} user={user} />
                ))}
              </div>

              {/* Desktop */}
              <div className="hidden md:block">
                <UserTable
                  users={paginatedUsers}
                  onSort={handleSort}
                  sortIcon={getSortIcon()}
                />
              </div>

              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 py-6">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(page - 1)}
                    disabled={page === 1}
                  >
                    Prev
                  </Button>

                  <div className="text-sm">
                    Page {page} of {totalPages}
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(page + 1)}
                    disabled={page === totalPages}
                  >
                    Next
                  </Button>
                </div>
              )}
            </>
          )}
        </>
      )}
    </section>
  );
};

export default UserListPage;
