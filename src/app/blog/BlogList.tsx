"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/Badge";
import { Card } from "@/components/Card";
import type { BlogPost } from "@/data/blog";

interface BlogListProps {
  posts: BlogPost[];
}

export function BlogList({ posts }: BlogListProps) {
  const [search, setSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    posts.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return Array.from(set);
  }, [posts]);

  const filtered = useMemo(() => {
    return posts.filter((post) => {
      const matchSearch =
        !search ||
        post.title.toLowerCase().includes(search.toLowerCase());
      const matchTag =
        !selectedTag || post.tags.includes(selectedTag);
      return matchSearch && matchTag;
    });
  }, [posts, search, selectedTag]);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <label htmlFor="blog-search" className="sr-only">
          Buscar por título
        </label>
        <input
          id="blog-search"
          type="search"
          placeholder="Buscar por título..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-sm rounded-lg border border-border bg-card px-4 py-2 text-foreground placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20 sm:w-80"
          aria-label="Buscar artículos por título"
        />
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedTag(null)}
            className={`rounded-full px-3 py-1 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-primary ${
              selectedTag === null
                ? "bg-primary text-white"
                : "bg-primary-light/50 text-foreground hover:bg-primary-light dark:bg-primary-light dark:text-primary"
            }`}
          >
            Todos
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(tag)}
              className={`rounded-full px-3 py-1 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-primary ${
                selectedTag === tag
                  ? "bg-primary text-white"
                  : "bg-primary-light/50 text-foreground hover:bg-primary-light dark:bg-primary-light dark:text-primary"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`}>
            <Card
              as="article"
              className="h-full transition-shadow hover:shadow-lg focus-visible:ring-2 focus-visible:ring-primary"
            >
              <div className="flex flex-wrap gap-2">
                {post.tags.slice(0, 2).map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
              <h2 className="mt-3 text-lg font-semibold text-foreground line-clamp-2">
                {post.title}
              </h2>
              <p className="mt-2 text-sm text-muted line-clamp-2">
                {post.excerpt}
              </p>
              <p className="mt-3 text-xs text-muted">
                {new Date(post.date).toLocaleDateString("es-MX", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}{" "}
                · {post.readTime} min lectura
              </p>
            </Card>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-12 text-center text-muted">
          No hay artículos que coincidan con tu búsqueda.
        </p>
      )}
    </div>
  );
}
