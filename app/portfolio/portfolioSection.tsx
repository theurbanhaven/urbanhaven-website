"use client";

import { useState, useEffect, useRef, useCallback } from "react";

import Image from "next/image";
import Link from "next/link";
import { projects } from "./project";

const categories = Array.from(new Set(projects.map((project) => project.type)));

const groupedProjects = categories
  .map((category) => ({
    category,
    photos: projects
      .filter((project) => project.type === category)
      .flatMap((project) => project.photos)
      .filter((photo) => photo.trim() !== "")
  }))
  .filter((group) => group.photos.length > 0);

function ImageSlider({
  photos,
  category,
  priority = false
}: {
  photos: string[];
  category: string;
  priority?: boolean;
}) {
  const [current, setCurrent] = useState(0);

  const [paused, setPaused] = useState(false);

  const [hovered, setHovered] = useState(false);

  const [reducedMotion, setReducedMotion] = useState(false);

  const touchStart = useRef<number | null>(null);

  const total = photos.length;

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setReducedMotion(media.matches);
    };

    update();

    media.addEventListener("change", update);

    return () => {
      media.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (total <= 1 || paused || hovered || reducedMotion) {
      return;
    }

    const timer = window.setTimeout(() => {
      nextSlide();
    }, 4000);

    return () => window.clearTimeout(timer);
  }, [current, total, paused, hovered, reducedMotion, nextSlide]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStart.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStart.current === null) return;

    const distance = touchStart.current - e.changedTouches[0].clientX;

    if (distance > 50) {
      nextSlide();
    }

    if (distance < -50) {
      prevSlide();
    }

    touchStart.current = null;
  };

  if (!total) return null;

  return (
    <div
      className="
        group relative
        w-full overflow-hidden
        rounded-2xl
        bg-[#f5f5f5]
        md:rounded-3xl
      "
      role="region"
      aria-label={`${category} interior gallery`}
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={() => {
        touchStart.current = null;
      }}
    >
      <div
        className="
          flex w-full
          transition-transform
          duration-700
          ease-in-out
          motion-reduce:transition-none
        "
        style={{
          transform: `translateX(-${current * 100}%)`
        }}
      >
        {photos.map((photo, index) => (
          <div
            key={`${photo}-${index}`}
            aria-hidden={current !== index}
            className="
              relative
              aspect-[4/3]
              w-full
              shrink-0
              md:aspect-[16/9]
            "
          >
            <Image
              src={photo}
              alt={`${category} Interior Design by UrbanHaven ${index + 1}`}
              fill
              priority={priority && index === 0}
              sizes="(max-width: 1400px) 100vw, 1400px"
              className="object-cover"
              draggable={false}
            />
          </div>
        ))}
      </div>

      {total > 1 && (
        <>
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous image"
            className="
              absolute left-3 top-1/2
              z-10 flex
              h-10 w-10
              -translate-y-1/2
              items-center justify-center
              rounded-full
              bg-white/90
              text-[#1a1a1a]
              shadow-lg
              backdrop-blur-sm
              transition-all duration-300
              hover:scale-110
              hover:bg-[#f95b48]
              hover:text-white
              md:left-6
              md:h-14 md:w-14
            "
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18L9 12L15 6" />
            </svg>
          </button>

          {/* NEXT ARROW */}

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next image"
            className="
              absolute right-3 top-1/2
              z-10 flex
              h-10 w-10
              -translate-y-1/2
              items-center justify-center
              rounded-full
              bg-white/90
              text-[#1a1a1a]
              shadow-lg
              backdrop-blur-sm
              transition-all duration-300
              hover:scale-110
              hover:bg-[#f95b48]
              hover:text-white
              md:right-6
              md:h-14 md:w-14
            "
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 18L15 12L9 6" />
            </svg>
          </button>

          <div
            className="
              pointer-events-none
              absolute inset-x-0 bottom-0
              h-24
              bg-gradient-to-t
              from-black/40
              to-transparent
            "
          />

          <div
            className="
              absolute bottom-5 left-1/2
              z-10 flex
              max-w-[50%]
              -translate-x-1/2
              items-center gap-1
              overflow-x-auto
              md:bottom-7
            "
          >
            {photos.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrent(index)}
                aria-label={`Go to image ${index + 1}`}
                aria-current={current === index ? "true" : undefined}
                className="flex h-6 shrink-0 items-center justify-center px-1"
              >
                <span
                  className={`
                    block h-2.5
                    rounded-full
                    transition-all duration-300
                    ${
                      current === index
                        ? "w-8 bg-[#f95b48]"
                        : "w-2.5 bg-white/80 hover:bg-white"
                    }
                  `}
                />
              </button>
            ))}
          </div>

          <div
            className="
              absolute bottom-4 right-4
              z-10 rounded-full
              bg-black/50
              px-3 py-1.5
              text-xs font-medium
              text-white
              backdrop-blur-sm
              md:bottom-6 md:right-6
              md:px-4 md:py-2
              md:text-sm
            "
          >
            {current + 1} / {total}
          </div>

          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setPaused(!paused)}
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              className="
                absolute bottom-4 left-4
                z-10 flex
                h-9 w-9
                items-center justify-center
                rounded-full
                bg-black/50
                text-sm text-white
                backdrop-blur-sm
                transition
                hover:bg-[#f95b48]
                md:bottom-6 md:left-6
              "
            >
              {paused ? "▶" : "Ⅱ"}
            </button>
          )}
        </>
      )}
    </div>
  );
}

export default function PortfolioSection() {
  const [filter, setFilter] = useState("All");

  const filteredGroups =
    filter === "All"
      ? groupedProjects
      : groupedProjects.filter((group) => group.category === filter);

  return (
    <div className="w-full bg-white">
      {/* HEADER */}

      <section className="px-4 pb-8 pt-12 text-center md:pt-20">
        <div className="mb-4 flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-[#f95b48]" />

          <span className="text-xs font-medium uppercase tracking-[0.3em] text-[#f95b48]">
            UrbanHaven
          </span>

          <span className="h-px w-12 bg-[#f95b48]" />
        </div>

        <h1 className="text-[clamp(36px,5vw,58px)] font-semibold leading-tight tracking-tight text-[#1a1a1a]">
          Our <span className="text-[#f95b48]">Portfolio</span>
        </h1>
      </section>

      {/* FILTERS */}

      <div
        className="
          mb-12 flex flex-wrap
          items-center justify-center
          gap-3 px-4
          md:mb-16
        "
      >
        {["All", ...categories].map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setFilter(category)}
            aria-pressed={filter === category}
            className={`
              rounded-full border
              px-5 py-2.5
              text-sm font-medium
              transition-all duration-300
              md:px-7

              ${
                filter === category
                  ? "border-[#f95b48] bg-[#f95b48] text-white shadow-lg shadow-[#f95b48]/20"
                  : "border-[#e5e5e5] bg-white text-[#4b4b4b] hover:border-[#f95b48] hover:text-[#f95b48]"
              }
            `}
          >
            {category}
          </button>
        ))}
      </div>

      <section
        className="
          mx-auto w-full
          max-w-[1400px]
          space-y-14
          px-4 sm:px-6
          md:space-y-20
          lg:px-10
        "
      >
        {filteredGroups.map((group, index) => (
          <div key={group.category}>
            {/* CATEGORY NAME */}

            <div className="mb-6 flex items-center gap-5">
              <h2 className="shrink-0 text-2xl font-semibold tracking-tight text-[#1a1a1a] md:text-[34px]">
                {group.category}{" "}
                <span className="text-[#f95b48]">Interiors</span>
              </h2>

              <div className="h-px flex-1 bg-gradient-to-r from-[#f95b48]/40 to-transparent" />
            </div>

            {/* SLIDER */}

            <ImageSlider
              photos={group.photos}
              category={group.category}
              priority={index === 0}
            />
          </div>
        ))}
      </section>

      {/* BOTTOM CTA */}

      <section className="mx-auto mt-20 max-w-[1400px] px-4 pb-20 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-3xl bg-[#1a1a1a] px-6 py-16 text-center text-white">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#f95b48]/25 blur-3xl" />

          <h2 className="relative text-3xl font-semibold md:text-5xl">
            Love These Designs?
            <br />
            <span className="text-[#f95b48]">Let's Create Yours.</span>
          </h2>

          <Link
            href="/contactus"
            className="
              relative mt-8
              inline-flex items-center
              justify-center gap-3
              rounded-full
              bg-[#f95b48]
              px-8 py-4
              font-semibold text-white
              transition-all duration-300
              hover:-translate-y-1
              hover:bg-[#e94b38]
            "
          >
            Book Free Consultation →
          </Link>
        </div>
      </section>
    </div>
  );
}
