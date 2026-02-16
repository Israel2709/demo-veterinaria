import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Card } from "@/components/Card";
import {
  blogPosts,
  getPostBySlug,
  getRelatedPosts,
} from "@/data/blog";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Artículo no encontrado" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post);

  return (
    <>
      <section className="border-b border-border bg-card py-12 sm:py-16">
        <Container>
          <div className="mx-auto max-w-3xl">
            <Link
              href="/blog"
              className="text-sm font-medium text-primary hover:underline focus-visible:ring-2 focus-visible:ring-primary rounded"
            >
              ← Volver al blog
            </Link>
            <div className="mt-4 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {post.title}
            </h1>
            <p className="mt-2 text-muted">
              {new Date(post.date).toLocaleDateString("es-MX", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}{" "}
              · {post.readTime} min de lectura
            </p>
          </div>
        </Container>
      </section>

      <article className="py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="prose prose-slate dark:prose-invert max-w-none">
              {post.content.map((block, i) =>
                block.type === "heading" ? (
                  <h2
                    key={i}
                    className="mt-8 text-xl font-semibold text-foreground first:mt-0"
                  >
                    {block.text}
                  </h2>
                ) : (
                  <p key={i} className="mt-3 text-muted">
                    {block.text}
                  </p>
                )
              )}
            </div>
          </div>
        </Container>
      </article>

      {related.length > 0 && (
        <section className="border-t border-border bg-card py-16 sm:py-20">
          <Container>
            <h2 className="text-2xl font-bold text-foreground">
              Artículos relacionados
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {related.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`}>
                  <Card
                    as="div"
                    className="h-full transition-shadow hover:shadow-lg focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <h3 className="font-semibold text-foreground">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted line-clamp-2">
                      {p.excerpt}
                    </p>
                    <p className="mt-2 text-xs text-muted">
                      {new Date(p.date).toLocaleDateString("es-MX")} ·{" "}
                      {p.readTime} min
                    </p>
                  </Card>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="py-12">
        <Container>
          <div className="flex justify-center">
            <Button href="/blog" variant="outline">
              Ver todos los artículos
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
