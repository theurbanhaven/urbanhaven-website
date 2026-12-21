"use client";
import { useState } from "react";
import Link from "next/link";
import BlogImage from "./BlogImage";
import { categories, fmtDate, posts } from "./posts";
import { featuredSlug, popular, trending } from "./extra";
import { theme } from "./theme";

export default function BlogIndex() {
  const [q, search] = useState("");
  const [cat, filter] = useState("All");
  const [order, sort] = useState("Featured");
  const [limit, show] = useState(4);
  const results = posts
    .filter(
      (p) =>
        (cat === "All" || p.category === cat) &&
        [
          p.title,
          p.category,
          p.excerpt,
          ...p.content.filter((x) => typeof x === "string")
        ]
          .join(" ")
          .toLowerCase()
          .includes(q.trim().toLowerCase())
    )
    .sort((a, b) =>
      order === "Oldest"
        ? a.date.localeCompare(b.date)
        : (order === "Featured"
            ? Number(b.slug === featuredSlug) - Number(a.slug === featuredSlug)
            : 0) || b.date.localeCompare(a.date)
    );
  return (
    <main style={theme} className="bg-[#fff6f4] px-4 py-16 text-stone-900">
      <div className="mx-auto max-w-[1180px]">
        <h1 className="text-center text-4xl font-semibold md:text-6xl">
          Ideas &amp; <span className="text-[#f95b48]">inspiration</span>
        </h1>
        <div className="mx-auto my-8 flex max-w-2xl flex-wrap gap-3">
          <input
            type="search"
            aria-label="Search articles"
            placeholder="Search kitchens, wardrobes, budgets…"
            value={q}
            onChange={(e) => {
              search(e.target.value);
              show(4);
            }}
            className="min-w-0 flex-1 rounded-full border bg-white px-5 py-3"
          />
          <select
            aria-label="Sort articles"
            className="rounded-full border bg-white px-4"
            value={order}
            onChange={(e) => {
              sort(e.target.value);
              show(4);
            }}
          >
            {["Featured", "Latest", "Oldest"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </div>
        <div className="mb-9 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              aria-pressed={cat === c}
              onClick={() => {
                filter(c);
                show(4);
              }}
              className={
                "rounded-full px-4 py-2 text-sm " +
                (cat === c ? "bg-stone-900 text-white" : "border bg-white")
              }
            >
              {c} ({posts.filter((p) => c === "All" || p.category === c).length}
              )
            </button>
          ))}
        </div>
        {!results.length && (
          <p role="status" className="text-center">
            No matching articles.{" "}
            <button
              className="underline"
              onClick={() => {
                search("");
                filter("All");
              }}
            >
              Clear filters
            </button>
          </p>
        )}
        <div className="grid gap-6 md:grid-cols-3">
          {results.slice(0, limit).map((p, i) => (
            <Link
              key={p.slug}
              href={"/blog/" + p.slug}
              className={
                "group overflow-hidden rounded-3xl bg-white shadow-sm " +
                (!i ? "md:col-span-3 md:grid md:grid-cols-2" : "")
              }
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <BlogImage
                  src={p.image}
                  alt={p.imageAlt}
                  label={p.title}
                  priority={i === 0}
                  className="transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="self-center p-6">
                <p className="text-xs uppercase tracking-widest text-[#ac3526]">
                  {p.slug === featuredSlug ? "Featured · " : ""}
                  {p.category}
                </p>
                <h2 className="my-3 text-2xl font-semibold">{p.title}</h2>
                <p className="text-stone-600">{p.excerpt}</p>
                <p className="mt-5 text-sm">
                  {fmtDate(p.date)} · {p.readTime} →
                </p>
              </div>
            </Link>
          ))}
        </div>
        {results.length > limit && (
          <button
            className="mx-auto mt-8 block rounded-full border bg-white px-6 py-3"
            onClick={() => show(limit + 6)}
          >
            Load more
          </button>
        )}
        {[
          { label: "Popular articles", ids: popular },
          { label: "Trending topics", ids: trending }
        ].map(
          ({ label, ids }) =>
            ids.length > 0 && (
              <section className="mt-8" key={label}>
                <h2 className="text-xl font-semibold">{label}</h2>
                {ids
                  .map((id) => posts.find((p) => p.slug === id))
                  .map(
                    (p) =>
                      p && (
                        <Link
                          className="mt-2 block underline"
                          key={p.slug}
                          href={"/blog/" + p.slug}
                        >
                          {p.title}
                        </Link>
                      )
                  )}
              </section>
            )
        )}
      </div>
    </main>
  );
}
