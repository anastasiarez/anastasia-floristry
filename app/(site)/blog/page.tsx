import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Section, SectionIntro } from "@/components/Section";
import { CTABand } from "@/components/CTABand";
import { blogPage, formatPostDate, posts } from "@/content/blog";
import { home } from "@/content/pages";
import { headerPhoto } from "@/content/site";
import { seo } from "@/content/seo";

export const metadata: Metadata = {
  title: seo.blog.title,
  description: seo.blog.description,
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <Hero
        titleTop={blogPage.title}
        image={headerPhoto.image}
        imageAlt={headerPhoto.imageAlt}
      />

      <Section width="content" compact>
        <SectionIntro body={blogPage.body} />

        <ul className="mt-16 border-t border-wisteria">
          {posts.map((post) => (
            <li key={post.slug} className="border-b border-wisteria">
              {/*
                Photo on the left at every width, as a thumbnail on phones so
                the title still has room to breathe. Alt text is honest about
                the stand-in until real photography replaces it.
              */}
              <Link
                href={`/blog/${post.slug}`}
                className="group grid grid-cols-[7.5rem_1fr] gap-5 py-8 sm:grid-cols-[11rem_1fr] sm:gap-8 md:grid-cols-[15rem_1fr] md:gap-10 md:py-10"
              >
                <div className="relative h-full min-h-24 overflow-hidden bg-linen">
                  <Image
                    src={post.image.src}
                    alt={post.image.alt}
                    fill
                    sizes="(min-width: 768px) 15rem, (min-width: 640px) 11rem, 7.5rem"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div>
                  <p className="eyebrow text-evergreen">{formatPostDate(new Date(post.date))}</p>
                  <h2 className="mt-3 text-display-2xs tracking-heading transition-colors duration-300 group-hover:text-evergreen md:mt-4">
                    {post.title}
                  </h2>
                  <p className="mt-3 md:mt-4">{post.excerpt}</p>
                  <span className="eyebrow link-underline mt-5 inline-block text-evergreen md:mt-6">
                    Read the post
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CTABand {...home.cta} />
    </>
  );
}
