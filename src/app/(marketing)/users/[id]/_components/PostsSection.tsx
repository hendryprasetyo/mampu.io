import { useMemo, useState, useCallback } from "react";
import { FileText, ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";

interface Post {
  id: number;
  title: string;
  body: string;
}

type SortOrder = "asc" | "desc" | null;

interface IPostsSectionProps {
  posts: Post[];
  isLoading: boolean;
}

const PostsSection = ({ posts, isLoading }: IPostsSectionProps) => {
  const [expandedPost, setExpandedPost] = useState<number | null>(null);
  const [postSortOrder, setPostSortOrder] = useState<SortOrder>(null);

  const sortedPosts = useMemo(() => {
    const sorted = [...posts];

    if (postSortOrder === "asc") {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    } else if (postSortOrder === "desc") {
      sorted.sort((a, b) => b.title.localeCompare(a.title));
    }

    return sorted;
  }, [posts, postSortOrder]);

  const handlePostSort = useCallback(() => {
    if (postSortOrder === null) {
      setPostSortOrder("asc");
    } else if (postSortOrder === "asc") {
      setPostSortOrder("desc");
    } else {
      setPostSortOrder(null);
    }
  }, [postSortOrder]);

  const getPostSortIcon = useCallback(() => {
    if (postSortOrder === null) {
      return <ArrowUpDown className="size-4" />;
    }

    if (postSortOrder === "asc") {
      return <ArrowUp className="size-4" />;
    }

    return <ArrowDown className="size-4" />;
  }, [postSortOrder]);

  if (isLoading) {
    return null; // akan di-handle di parent dengan PostsLoading
  }

  if (posts.length === 0) {
    return (
      <div className="bg-muted/50 border rounded-xl p-8 text-center">
        <FileText className="size-12 mx-auto text-muted-foreground mb-3" />
        <p className="text-muted-foreground">No posts available</p>
      </div>
    );
  }

  return (
    <div className="bg-card border rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <FileText className="size-5 text-primary" />
          Posts ({posts.length})
        </h2>

        <button
          onClick={handlePostSort}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-muted transition-colors text-sm font-medium group"
        >
          {getPostSortIcon()}
          <span className="text-xs text-muted-foreground group-hover:text-foreground">
            {postSortOrder === null && "Sort"}
            {postSortOrder === "asc" && "A-Z"}
            {postSortOrder === "desc" && "Z-A"}
          </span>
        </button>
      </div>

      <div className="space-y-3">
        {sortedPosts.map((post) => (
          <PostItem
            key={post.id}
            post={post}
            isExpanded={expandedPost === post.id}
            onToggle={(id) => setExpandedPost(expandedPost === id ? null : id)}
          />
        ))}
      </div>
    </div>
  );
};
export default PostsSection;

interface Post {
  id: number;
  title: string;
  body: string;
}

interface IPostItemProps {
  post: Post;
  isExpanded: boolean;
  onToggle: (id: number) => void;
}

const PostItem = ({ post, isExpanded, onToggle }: IPostItemProps) => {
  return (
    <button
      onClick={() => onToggle(post.id)}
      className="w-full text-left p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors group"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="font-medium text-sm group-hover:text-primary transition-colors line-clamp-1">
            {post.title}
          </p>
          {!isExpanded && (
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
              {post.body}
            </p>
          )}
        </div>
        <span className="text-xs text-muted-foreground shrink-0">
          #{post.id}
        </span>
      </div>

      {isExpanded && (
        <div className="mt-3 pt-3 border-t">
          <p className="text-sm text-foreground leading-relaxed">{post.body}</p>
        </div>
      )}
    </button>
  );
};
