import type { Metadata } from "next";
import Link from "next/link";
import { BlogList } from "./BlogList";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { blogPosts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Artículos sobre vacunación, nutrición, cuidados y bienestar de perros y gatos. Consejos de VitalVet.",
};

export default function BlogPage() {
  return (
    <>
      <section className="border-b border-border bg-card py-12 sm:py-16">
        <Container>
          <SectionHeader
            title="Blog"
            subtitle="Consejos y guías para el cuidado de tu mascota."
            centered
          />
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <BlogList posts={blogPosts} />
        </Container>
      </section>
    </>
  );
}
