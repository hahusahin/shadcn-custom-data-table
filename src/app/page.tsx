import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="mt-4 rounded-lg border border-zinc-200 dark:border-zinc-800 p-6 w-full">
          <h2 className="text-xl font-semibold mb-2 text-black dark:text-zinc-50">
            🎯 DataTable With Server-Side Pagination
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
            A comprehensive, reusable DataTable component with server-side
            pagination, sorting, filtering, row selection, column resizing, and
            more.
          </p>
          <Link
            href="/employees/server"
            className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            View DataTable Demo →
          </Link>
        </div>
        <div className="mt-4 rounded-lg border border-zinc-200 dark:border-zinc-800 p-6 w-full">
          <h2 className="text-xl font-semibold mb-2 text-black dark:text-zinc-50">
            🎯 DataTable With Client-Side Pagination
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
            A comprehensive, reusable DataTable component with server-side
            pagination, sorting, filtering, row selection, column resizing, and
            more.
          </p>
          <Link
            href="/employees/client"
            className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            View DataTable Demo →
          </Link>
        </div>
      </main>
    </div>
  );
}
