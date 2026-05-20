"use client";

import { useRouter } from "next/navigation";

import { Card, CardContent } from "@/components/ui/card";

import { Globe, Mail } from "lucide-react";

import { IUser } from "@/types/response";

interface Props {
  user: IUser;
}

export const UserCard = ({ user }: Props) => {
  const router = useRouter();

  const websiteUrl = user.website.startsWith("http")
    ? user.website
    : `https://${user.website}`;

  return (
    <Card
      role="button"
      tabIndex={0}
      onClick={() => router.push(`/users/${user.id}`)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          router.push(`/users/${user.id}`);
        }
      }}
      className="cursor-pointer transition hover:shadow-md active:scale-[0.99]"
    >
      <CardContent className="space-y-4">
        <div>
          <h3 className="line-clamp-1 text-base font-semibold">{user.name}</h3>

          <p className="text-sm text-muted-foreground">@{user.username}</p>
        </div>

        <div className="space-y-2 text-sm">
          {/* Email */}
          <div className="flex items-center gap-2 text-muted-foreground">
            <Mail className="size-4 shrink-0" />

            <span className="truncate">{user.email}</span>
          </div>

          {/* Website */}
          <div className="flex items-center gap-2 text-muted-foreground">
            <Globe className="size-4 shrink-0" />

            <a
              href={websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => event.stopPropagation()}
              className="truncate underline-offset-4 hover:underline"
            >
              {user.website}
            </a>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
