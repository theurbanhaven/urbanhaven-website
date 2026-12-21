import Consultation from "../Consultation";
import Share from "../Share";
import { faqs, projects, site, updated } from "../extra";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/app/components/layout/Navbar";
import Footer from "@/app/components/layout/Footer";
import BlogImage from "../BlogImage";
import ProgressBar from "../ProgressBar";
import { theme } from "../theme";
import { posts, fmtDate, type PostContent } from "../posts";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    metadataBase: new URL(site),
    title: `${post.title} | UrbanHaven Blog`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: `${post.date}T00:00:00+05:30`,
      images: [{ url: post.image, alt: post.imageAlt }]
    }
  };
}

function Body({ lines, slug }: { lines: PostContent[]; slug: string }) {
  const out: ReactNode[] = [];
  let bullets: string[] = [];

  const flush = (k: number) => {
    if (!bullets.length) return;

    out.push(
      <ul key={`u${k}`} className="my-5 grid gap-3">
        {bullets.map((b, i) => (
          <li
            key={i}
            className="relative pl-8 text-[17px] leading-[1.75] text-[var(--uh-text)] before:absolute before:left-0 before:top-[5px] before:grid before:h-5 before:w-5 before:place-items-center before:rounded-full before:bg-[var(--uh-accent)] before:text-[11px] before:text-white before:content-['✓']"
          >
            {b}
          </li>
        ))}
      </ul>
    );
    bullets = [];
  };

  const mid = lines.findIndex(
    (line, i) =>
      i >= Math.floor(lines.length / 2) &&
      typeof line === "string" &&
      line.startsWith("## ")
  );
  lines.forEach((line, i) => {
    if (typeof line !== "string") {
      flush(i);
      out.push(
        <figure key={i} className="my-8 sm:my-10">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[var(--uh-soft)]">
            <BlogImage
              key={line.src}
              src={line.src}
              alt={line.alt}
              label={line.alt}
              sizes="(min-width: 840px) 700px, 90vw"
            />
          </div>
          {line.caption && (
            <figcaption className="mt-3 text-center text-sm leading-relaxed text-[var(--uh-mute)]">
              {line.caption}
            </figcaption>
          )}
        </figure>
      );
      return;
    }

    if (line.startsWith("- ")) {
      bullets.push(line.slice(2));
      return;
    }

    flush(i);
    if (i === mid) out.push(<Consultation key={slug} slug={slug} />);
    if (line.startsWith("## ")) {
      out.push(
        <h2
          id={"section-" + i}
          key={i}
          className="scroll-mt-28 mb-3 mt-10 text-2xl font-semibold text-[var(--uh-ink)] sm:text-[28px]"
        >
          {line.slice(3)}
        </h2>
      );
    } else {
      out.push(
        <p
          key={i}
          className="my-5 text-[17px] leading-[1.85] text-[var(--uh-text)]"
        >
          {line}
        </p>
      );
    }
  });

  flush(lines.length);
  if (mid === -1) out.push(<Consultation key={slug} slug={slug} />);
  return <>{out}</>;
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const url = site + "/blog/" + post.slug;
  const questions = faqs[slug] ?? [];
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      image: site + post.image,
      mainEntityOfPage: url,
      datePublished: post.date,
      dateModified: updated[slug] || post.date,
      author: {
        "@type": "Organization",
        name: "UrbanHaven Design Team",
        url: site
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        ["Home", site],
        ["Blog", site + "/blog"],
        [post.title, url]
      ].map(([name, item], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        item
      }))
    }
  ];
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c")
        }}
      />
      <ProgressBar />

      <section className="w-full py-8">
        <Navbar />
      </section>

      <article
        style={theme}
        className="relative overflow-clip bg-[var(--uh-soft)] px-4 pb-20 pt-12 sm:px-6 md:pt-16"
      >
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[color-mix(in_srgb,var(--uh-accent)_14%,transparent)] blur-3xl" />

        <div className="relative mx-auto max-w-[780px] xl:pr-0 xl:translate-x-28">
          <nav aria-label="Breadcrumb" className="mb-4 text-sm">
            <Link href="/">Home</Link> / <Link href="/blog">Blog</Link> /{" "}
            {post.title}
          </nav>
          <Link
            href="/blog"
            className="text-sm font-medium text-[var(--uh-accent)] hover:underline"
          >
            ← All articles
          </Link>

          <span className="mt-6 block text-xs font-medium uppercase tracking-[0.25em] text-[var(--uh-accent)]">
            {post.category}
          </span>

          <h1 className="mt-3 text-[clamp(30px,5vw,48px)] font-semibold leading-[1.15] text-[var(--uh-ink)]">
            {post.title}
          </h1>

          <p className="mt-4 text-sm text-[var(--uh-mute)]">
            By UrbanHaven Design Team · {fmtDate(post.date)} · {post.readTime}
            {updated[slug] && " · Updated " + fmtDate(updated[slug])}
          </p>

          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-3xl shadow-[0_25px_60px_-20px_rgba(249,91,72,0.45)]">
            <BlogImage
              key={post.image}
              src={post.image}
              alt={post.imageAlt}
              label={post.title}
              sizes="(min-width: 840px) 780px, 95vw"
              priority
            />
          </div>

          <Share url={url} title={post.title} />
          <div className="xl:absolute xl:inset-y-0 xl:-left-[300px] xl:w-[270px]">
            <nav
              aria-label="Article sections"
              className="rounded-2xl border bg-white p-5 xl:sticky xl:top-28 xl:max-h-[75vh] xl:overflow-y-auto"
            >
              <strong>In this article</strong>
              {post.content.map(
                (line, i) =>
                  typeof line === "string" &&
                  line.startsWith("## ") && (
                    <a
                      className="mt-2 block text-sm text-[#ab3525] hover:underline"
                      key={i}
                      href={"#section-" + i}
                    >
                      {line.slice(3)}
                    </a>
                  )
              )}
              <a href="#consultation" className="mt-3 block font-semibold">
                Book a consultation →
              </a>
            </nav>
          </div>
          <div className="mt-8 rounded-3xl border border-[var(--uh-line)] bg-white px-6 py-8 shadow-sm sm:px-10">
            <p className="border-l-4 border-[var(--uh-accent)] pl-4 text-lg font-medium italic leading-relaxed text-[var(--uh-ink)]">
              {post.excerpt}
            </p>

            <Body lines={post.content} slug={slug} />
            {questions.length > 0 && (
              <section className="mt-10">
                <h2 className="mb-4 text-2xl font-semibold">
                  Frequently asked questions
                </h2>
                {questions.map(([q, a]) => (
                  <details key={q} className="border-t py-4">
                    <summary className="cursor-pointer font-medium">
                      {q}
                    </summary>
                    <p className="mt-2 leading-7 text-stone-600">{a}</p>
                  </details>
                ))}
              </section>
            )}
            <aside className="mt-8 border-t pt-5">
              <strong>UrbanHaven Design Team</strong>
              <p>
                Our team writes about space planning, custom storage and
                finishes for homes in Delhi NCR.
              </p>
            </aside>
            <section className="mt-8">
              <h2 className="text-xl font-semibold">Explore our work</h2>
              {projects[slug]?.map((p) => (
                <Link
                  className="my-2 block underline"
                  key={p.href}
                  href={p.href}
                >
                  {p.title}
                </Link>
              ))}
              <Link href="/portfolio" className="text-[#ab3525]">
                View portfolio →
              </Link>
            </section>
          </div>

          <div className="relative mt-12 overflow-hidden rounded-3xl bg-[#1a1a1a] px-6 py-10 text-center text-white shadow-xl">
            <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[color-mix(in_srgb,var(--uh-accent)_35%,transparent)] blur-3xl" />

            <h2 className="relative text-2xl font-semibold">
              Planning your home interiors?
            </h2>

            <p className="relative mx-auto mt-2 max-w-[420px] text-white/70">
              Talk to our designers and get a clear estimate.
            </p>

            <Link
              href="#consultation"
              className="relative mt-6 inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#ff7a66,#f95b48)] px-9 py-3.5 font-medium text-white shadow-[0_12px_30px_-8px_rgba(249,91,72,0.7)] transition hover:-translate-y-0.5"
            >
              Request consultation <span aria-hidden>→</span>
            </Link>
          </div>

          {related.length > 0 && (
            <div className="mt-14">
              <h2 className="mb-5 text-xl font-semibold text-[var(--uh-ink)]">
                Keep reading
              </h2>

              <div className="grid gap-5 sm:grid-cols-2">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/blog/${r.slug}`}
                    className="group rounded-2xl border border-[var(--uh-line)] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--uh-accent)]">
                      {r.category}
                    </span>
                    <p className="mt-2 font-semibold leading-snug text-[var(--uh-ink)]">
                      {r.title}
                    </p>
                    <span className="mt-3 inline-block text-sm text-[var(--uh-accent)] transition group-hover:translate-x-1">
                      Read →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      <section className="w-full">
        <Footer />
      </section>
    </div>
  );
}
