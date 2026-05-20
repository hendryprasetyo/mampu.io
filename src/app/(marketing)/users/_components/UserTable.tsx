"use client";

import Link from "next/link";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { userColumns } from "@/constants/UserColumn";
import { IUser } from "@/types/response";
import { Button } from "@/components/ui/button";

interface Props {
  users: IUser[];
  onSort?: () => void;
  sortIcon?: "default" | "asc" | "desc";
}

export const UserTable = ({ users, onSort, sortIcon = "default" }: Props) => {
  const getSortIconComponent = () => {
    if (sortIcon === "asc") return <ArrowUp className="size-4" />;
    if (sortIcon === "desc") return <ArrowDown className="size-4" />;
    return <ArrowUpDown className="size-4" />;
  };

  return (
    <div className="overflow-hidden rounded-xl border">
      <Table>
        <TableHeader>
          <TableRow>
            {userColumns.map((column) => (
              <TableHead key={column.key}>
                {column.key === "name" ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={onSort}
                    className="h-auto p-0 font-semibold hover:bg-transparent"
                  >
                    {column.label}
                    <span className="ml-2">{getSortIconComponent()}</span>
                  </Button>
                ) : (
                  column.label
                )}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id} className="cursor-pointer">
              <TableCell>
                <div>
                  <p className="font-medium">{user.name}</p>

                  <p className="text-sm text-muted-foreground">
                    @{user.username}
                  </p>
                </div>
              </TableCell>

              <TableCell>{user.email}</TableCell>

              <TableCell>
                <a
                  href={
                    user.website.startsWith("http")
                      ? user.website
                      : `https://${user.website}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                  onClick={(event) => event.stopPropagation()}
                >
                  {user.website}
                </a>
              </TableCell>

              <TableCell>
                <Link
                  href={`/users/${user.id}`}
                  className="block border w-fit rounded-full px-3 py-0.5 hover:bg-black hover:text-white transition-all hover:shadow-md"
                >
                  Detail
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
