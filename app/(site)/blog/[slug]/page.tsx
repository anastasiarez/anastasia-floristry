import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { CTABand } from "@/components/CTABand";
import { formatPostDate, posts, type Post } from "@/content/blog";
import { home } from "@/content/pages";
import { headerPhoto } from "@/content/site";

type Params = { params: Promise<{ slug: string }> };

/** Every post is known at build time, so nothing is rendered on demand. */
export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

function findPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
    },
  };
}

/** BlogPosting structured data, matched to the visible copy. */
function PostSchema({ post }: { post: Post }) {
  const json = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    url: `/blog/${post.slug}`,
    author: { "@type": "Organization", name: "Anastasia Floristry" },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

/**
 * `params` is runtime data, so it is read inside <Suspense>: the shell stays
 * prerenderable and the navigation stays instant (Cache Components).
 */
export default function BlogPostPage({ params }: Params) {
  return (
    <Suspense
      fallback={
        <Section width="content">
          <div aria-hidden className="min-h-[40svh]" />
        </Section>
      }
    >
      <PostContent params={params} />
    </Suspense>
  );
}

async function PostContent({ params }: Params) {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) notFound();

  return (
    <>
      <Hero
        titleTop={post.title}
        eyebrow={formatPostDate(new Date(post.date))}
        image={headerPhoto.image}
        imageAlt={headerPhoto.imageAlt}
      />

      <Section width="content">
        <article>
          <div className="space-y-6">
            {post.body.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>

          <p className="mt-14">
            <Link href="/blog" className="eyebrow link-underline text-evergreen">
              All posts
            </Link>
          </p>
        </article>
      </Section>

      <CTABand {...home.cta} />
      <PostSchema post={post} />
    </>
  );
}
