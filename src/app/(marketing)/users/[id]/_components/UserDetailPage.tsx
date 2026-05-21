"use client";

import Link from "next/link";
import { useDetailUser } from "@/api/user/get";
import { usePosts } from "@/api/post/get";
import { useTodos } from "@/api/todo/get";
import { ArrowLeft, AlertCircle } from "lucide-react";

import PostsLoading from "./PostsLoading";
import UserDetailLoading from "./UserDetailLoading";
import TodosLoading from "./TodosLoading";
import HeroSection from "./HeroSection";
import ContactInfoSection from "./ContactInfoSection";
import CompanySection from "./CompanySection";
import AddressSection from "./AddressSection";
import PostsSection from "./PostsSection";
import { TodosSection } from "./TodosSection";

interface IUserDetailPageProps {
  identifier: number;
}

const UserDetailPage = ({ identifier }: IUserDetailPageProps) => {
  const { data: user, isLoading, isError } = useDetailUser({ id: identifier });
  const { data: posts = [], isLoading: postsLoading } = usePosts({
    userId: identifier,
  });
  const { data: todos = [], isLoading: todosLoading } = useTodos({
    userId: identifier,
  });

  const todoStats = {
    total: todos.length,
    completed: todos.filter((t) => t.completed).length,
    pending: todos.length - todos.filter((t) => t.completed).length,
  };

  if (isLoading) {
    return <UserDetailLoading />;
  }

  if (isError || !user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
        <div className="text-center space-y-4">
          <AlertCircle className="size-12 mx-auto text-destructive" />
          <h1 className="text-2xl font-bold">User not found</h1>
          <p className="text-muted-foreground">
            The user you&apos;re looking for doesn&apos;t exist or has been
            removed.
          </p>
          <Link
            href="/users"
            className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <ArrowLeft className="size-4" />
            Back to Users
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Navigation */}
      <nav className="mb-8">
        <Link
          href="/users"
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted transition-colors text-sm font-medium group"
        >
          <ArrowLeft className="size-4 group-hover:-translate-x-1 transition-transform" />
          Back to Users
        </Link>
      </nav>

      <div className="max-w-5xl mx-auto space-y-8">
        {/* Hero Section */}
        <HeroSection
          user={user}
          postsCount={posts.length}
          completedTodos={todoStats.completed}
          pendingTodos={todoStats.pending}
        />

        {/* Contact Information */}
        <ContactInfoSection user={user} />

        {/* Company & Address */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {user.company && <CompanySection company={user.company} />}
          {user.address && <AddressSection address={user.address} />}
        </div>

        {/* Posts Section */}
        {!postsLoading && <PostsSection posts={posts} isLoading={false} />}
        {postsLoading && <PostsLoading />}

        {/* Todos Section */}
        {!todosLoading && <TodosSection todos={todos} isLoading={false} />}
        {todosLoading && <TodosLoading />}
      </div>
    </>
  );
};

export default UserDetailPage;
