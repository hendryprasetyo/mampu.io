import { Code } from "lucide-react";

interface User {
  name: string;
  username: string;
  website?: string;
}

interface IUserHeroSectionProps {
  user: User;
  postsCount: number;
  completedTodos: number;
  pendingTodos: number;
}

const HeroSection = ({
  user,
  postsCount,
  completedTodos,
  pendingTodos,
}: IUserHeroSectionProps) => {
  return (
    <div className="relative">
      <div className="absolute inset-0 bg-linear-to-br from-primary/10 via-transparent to-transparent rounded-2xl blur-3xl" />

      <div className="relative bg-card border rounded-2xl overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-grid-pattern" />
        </div>

        <div className="relative px-6 py-8 sm:px-8 sm:py-12">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div className="flex items-start gap-6">
              <div className="size-24 sm:size-32 rounded-2xl bg-linear-to-br from-primary to-primary/60 flex items-center justify-center text-white font-bold text-4xl sm:text-5xl shadow-lg">
                {user.name.charAt(0).toUpperCase()}
              </div>

              <div className="pt-2 flex-1 min-w-0">
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight truncate">
                  {user.name}
                </h1>
                <p className="text-lg text-muted-foreground font-medium truncate">
                  @{user.username}
                </p>
                {user.website && (
                  <p className="text-sm text-primary mt-3 flex items-center gap-2 truncate">
                    <Code className="size-4 shrink-0" />
                    <span className="truncate">{user.website}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Activity Stats */}
            <div className="flex gap-6 py-2">
              <div className="text-center">
                <p className="text-2xl font-bold">{postsCount}</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">
                  Posts
                </p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold">{completedTodos}</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">
                  Done
                </p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold">{pendingTodos}</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">
                  Pending
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default HeroSection;
