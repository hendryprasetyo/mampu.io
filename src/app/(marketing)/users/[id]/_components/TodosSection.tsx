import { useMemo, useState, useCallback } from "react";
import {
  Circle,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  CheckCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

type SortOrder = "asc" | "desc" | null;
type TodoFilter = "all" | "completed" | "pending";

interface ITodosSectionProps {
  todos: Todo[];
  isLoading: boolean;
}

export const TodosSection = ({ todos, isLoading }: ITodosSectionProps) => {
  const [todoFilter, setTodoFilter] = useState<TodoFilter>("all");
  const [todoSortOrder, setTodoSortOrder] = useState<SortOrder>(null);

  const todoStats = useMemo(() => {
    const completed = todos.filter((t) => t.completed).length;
    const pending = todos.length - completed;
    return { total: todos.length, completed, pending };
  }, [todos]);

  const filteredTodos = useMemo(() => {
    if (todoFilter === "completed") return todos.filter((t) => t.completed);
    if (todoFilter === "pending") return todos.filter((t) => !t.completed);
    return todos;
  }, [todos, todoFilter]);

  const sortedAndFilteredTodos = useMemo(() => {
    const sorted = [...filteredTodos];

    if (todoSortOrder === "asc") {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    } else if (todoSortOrder === "desc") {
      sorted.sort((a, b) => b.title.localeCompare(a.title));
    }

    return sorted;
  }, [filteredTodos, todoSortOrder]);

  const handleTodoSort = useCallback(() => {
    if (todoSortOrder === null) {
      setTodoSortOrder("asc");
    } else if (todoSortOrder === "asc") {
      setTodoSortOrder("desc");
    } else {
      setTodoSortOrder(null);
    }
  }, [todoSortOrder]);

  const getTodoSortIcon = useCallback(() => {
    if (todoSortOrder === null) {
      return <ArrowUpDown className="size-4" />;
    }

    if (todoSortOrder === "asc") {
      return <ArrowUp className="size-4" />;
    }

    return <ArrowDown className="size-4" />;
  }, [todoSortOrder]);

  if (isLoading) {
    return null; // akan di-handle di parent dengan TodosLoading
  }

  if (todos.length === 0) {
    return (
      <div className="bg-muted/50 border rounded-xl p-8 text-center">
        <Circle className="size-12 mx-auto text-muted-foreground mb-3" />
        <p className="text-muted-foreground">No todos available</p>
      </div>
    );
  }

  return (
    <div className="bg-card border rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <Circle className="size-5 text-primary" />
          Todos ({todos.length})
        </h2>

        <button
          onClick={handleTodoSort}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-muted transition-colors text-sm font-medium group"
        >
          {getTodoSortIcon()}
          <span className="text-xs text-muted-foreground group-hover:text-foreground">
            {todoSortOrder === null && "Sort"}
            {todoSortOrder === "asc" && "A-Z"}
            {todoSortOrder === "desc" && "Z-A"}
          </span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {(["all", "completed", "pending"] as const).map((filter) => (
          <button
            key={filter}
            onClick={() => setTodoFilter(filter)}
            className={cn(
              "px-3 py-1 rounded-full text-sm font-medium transition-colors capitalize",
              todoFilter === filter
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80",
            )}
          >
            {filter}
            {filter === "completed" && ` (${todoStats.completed})`}
            {filter === "pending" && ` (${todoStats.pending})`}
            {filter === "all" && ` (${todoStats.total})`}
          </button>
        ))}
      </div>

      {/* Todo List */}
      {sortedAndFilteredTodos.length > 0 ? (
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {sortedAndFilteredTodos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-muted-foreground">
          <Circle className="size-8 mx-auto mb-2 opacity-50" />
          <p className="text-sm">No {todoFilter} todos</p>
        </div>
      )}
    </div>
  );
};

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

interface ITodoItemProps {
  todo: Todo;
}

export const TodoItem = ({ todo }: ITodoItemProps) => {
  return (
    <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors group">
      <div
        className={cn(
          "mt-1 shrink-0 rounded transition-all",
          todo.completed
            ? "text-green-500"
            : "text-muted-foreground group-hover:text-primary",
        )}
      >
        {todo.completed ? (
          <CheckCircle className="size-5" />
        ) : (
          <Circle className="size-5" />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p
          className={cn(
            "text-sm transition-colors",
            todo.completed
              ? "line-through text-muted-foreground"
              : "text-foreground",
          )}
        >
          {todo.title}
        </p>
      </div>

      {todo.completed && (
        <span className="text-xs bg-green-500/20 text-green-700 px-2 py-1 rounded shrink-0">
          Done
        </span>
      )}
    </div>
  );
};
