import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sol9" },
      { name: "description", content: "Sol9 — simple, fast, effective." },
      { property: "og:title", content: "Sol9" },
      { property: "og:description", content: "Sol9 — simple, fast, effective." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6 text-center">
      <h1 className="text-6xl font-bold tracking-tight text-foreground">Sol9</h1>
      <p className="max-w-md text-lg text-muted-foreground">
        Simple. Fast. Effective.
      </p>
      <a
        href="#"
        className="rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
      >
        Get started
      </a>
    </main>
  );
}
