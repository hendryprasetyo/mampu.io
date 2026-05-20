"use client";

import Link from "next/link";

const HomePage = () => {
  return (
    <main className="min-h-screen bg-white text-black">
      <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6 py-10">
        <div className="flex h-full w-full flex-col items-center justify-center text-center">
          <div className="max-w-3xl">
            <p className="mb-4 inline-flex rounded-full border border-black px-4 py-1 text-sm font-medium">
              Next.js • TypeScript • TailwindCSS • React Query • Jest
            </p>

            <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              User Operations
              <span className="block text-neutral-600">
                Dashboard Workspace
              </span>
            </h1>

            <p className="mt-6 text-base leading-7 text-neutral-700 md:text-lg">
              A responsive user management workspace built with modern Next.js
              architecture. Explore users, activity insights, posts, todos,
              filters, and detailed operations in a clean black and white
              interface.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/users"
                className="inline-flex items-center justify-center rounded-xl bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800"
              >
                Explore Users
              </Link>

              <a
                href="https://jsonplaceholder.typicode.com/users"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl border border-black px-6 py-3 text-sm font-semibold transition hover:bg-black hover:text-white"
              >
                View API Source
              </a>
            </div>
          </div>

          <div className="mt-14 grid w-full max-w-5xl gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-black bg-white p-6 text-left shadow-sm">
              <h3 className="text-lg font-semibold">User Insights</h3>

              <p className="mt-3 text-sm leading-6 text-neutral-700">
                View enriched user activity including total posts, completed
                todos, and pending tasks.
              </p>
            </div>

            <div className="rounded-2xl border border-black bg-white p-6 text-left shadow-sm">
              <h3 className="text-lg font-semibold">Advanced Filtering</h3>

              <p className="mt-3 text-sm leading-6 text-neutral-700">
                Search users instantly and filter operations by activity
                conditions and todo status.
              </p>
            </div>

            <div className="rounded-2xl border border-black bg-white p-6 text-left shadow-sm">
              <h3 className="text-lg font-semibold">Responsive Experience</h3>

              <p className="mt-3 text-sm leading-6 text-neutral-700">
                Optimized layouts for desktop and mobile with accessible
                interactions and clean navigation flow.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default HomePage;
