"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode
} from "react";
import Image from "next/image";
import Link from "next/link";

const theme = {
  "--uh-ink": "#1a1a1a",
  "--uh-text": "#4b4b4b",
  "--uh-mute": "#7a7a7a",
  "--uh-accent": "#f95b48",
  "--uh-soft": "#fff6f4",
  "--uh-line": "#f1e3e0"
} as CSSProperties;

const B = ({ children }: { children: ReactNode }) => (
  <b className="font-semibold text-[var(--uh-ink)]">{children}</b>
);

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setShown(true), io.disconnect()),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, shown] as const;
}

function Reveal({
  children,
  className = ""
}: {
  children: ReactNode;
  className?: string;
}) {
  const [ref, shown] = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        shown
          ? "translate-y-0 opacity-100"
          : "translate-y-8 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function PhaseImage({ src, alt, n }: { src: string; alt: string; n: number }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--uh-soft)] md:aspect-auto md:h-full md:min-h-[320px]">
      {failed ? (
        <div className="absolute inset-0 grid place-items-center text-sm text-[var(--uh-mute)]">
          Add photo: public{src}
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width:768px) 40vw, 100vw"
          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
          onError={() => setFailed(true)}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
      <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--uh-accent)] shadow-md backdrop-blur">
        Phase {n}
      </span>
    </div>
  );
}

const phases = [
  {
    pay: "10% Booking",
    title: "Booking & Confirmation",
    img: "/Process/Photo1.jpeg",
    alt: "Client consultation with UrbanHaven designer",
    points: [
      <>
        After consultation, requirement discussion and project finalization, the
        client confirms the order.
      </>,
      <>
        An initial <B>10% booking amount</B> is payable to confirm the project.
      </>
    ]
  },
  {
    pay: "50% Payment",
    title: "Design Finalization & Production",
    img: "/Process/Photo2.jpeg",
    alt: "Modular unit production at the factory",
    points: [
      <>
        Once designs are finalized and materials are selected and approved by
        the client, the order is forwarded to the factory for modular unit
        production.
      </>,
      <>
        Simultaneously, <B>civil work begins</B> at the project site.
      </>,
      <>
        <B>50% payment</B> is payable before forwarding the order for production
        and commencing execution.
      </>
    ],
    parallel: ["Factory production", "Civil work at site"]
  },
  {
    pay: "40% Payment",
    title: "Dispatch & Installation",
    img: "/Process/Photo3.jpeg",
    alt: "Modular units being installed at the project site",
    points: [
      <>
        Once the modular units are ready, they are dispatched from the factory
        to the project site.
      </>,
      <>
        The remaining civil work continues at the site alongside modular
        production and dispatch.
      </>,
      <>
        The final <B>40% payment</B> must be cleared before the modular
        installation phase begins.
      </>
    ],
    parallel: ["Modular dispatch", "Remaining civil work"]
  },
  {
    pay: "After handover",
    free: true,
    title: "Post-Handover Support & Warranty",
    img: "/Process/Photo4.jpeg",
    alt: "Completed UrbanHaven home interior",
    points: [
      <>
        <B>6-Month Service Support:</B> after handover, we attend to any
        execution-related issues or repair requirements raised within six
        months.
      </>,
      <>
        <B>Warranty on your work:</B> 1 year on civil work and 10 years on
        modular units, counted from the date of project handover.
      </>
    ],
    warranty: [
      {
        period: "6 Months",
        title: "Service Support",
        desc: "Execution-related issues and repairs after handover.",
        box: "border-[#ffd3cb] bg-[#fff1ee]",
        num: "text-[var(--uh-accent)]",
        head: "text-[var(--uh-ink)]",
        text: "text-[var(--uh-mute)]"
      },
      {
        period: "1 Year",
        title: "Civil Work Warranty",
        desc: "On civil work, from the date of handover.",
        box: "border-[#1a1a1a] bg-[#1a1a1a]",
        num: "text-[var(--uh-accent)]",
        head: "text-white",
        text: "text-white/70"
      },
      {
        period: "10 Years",
        title: "Modular Warranty",
        desc: "On modular units, from the date of handover.",
        box: "border-[var(--uh-accent)] bg-[var(--uh-accent)]",
        num: "text-white",
        head: "text-white",
        text: "text-white/85"
      }
    ]
  }
];

const stats = [
  ["4", "Simple phases"],
  ["10 / 50 / 40", "Payment split (%)"],
  ["10 Years", "Warranty on modular"]
];

const breakdown = [
  ["10%", "Phase 1 – Booking", "Total paid: 10%"],
  ["50%", "Phase 2 – Design Finalization & Production", "Total paid: 60%"],
  ["40%", "Phase 3 – Before Installation", "Total paid: 100%"]
];

function PaymentBreakdown() {
  const [ref, shown] = useInView<HTMLDivElement>();
  const seg =
    "h-full rounded-full bg-[linear-gradient(90deg,#ff8a78,var(--uh-accent))] transition-[width] duration-[1600ms] ease-out motion-reduce:transition-none";
  return (
    <div
      ref={ref}
      className="relative mt-20 overflow-hidden rounded-3xl bg-[#1a1a1a] px-5 py-10 text-white shadow-xl sm:px-10 sm:py-12"
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[color-mix(in_srgb,var(--uh-accent)_35%,transparent)] blur-3xl" />
      <p className="relative text-center text-xs font-medium uppercase tracking-[0.3em] text-[var(--uh-accent)]">
        Transparent pricing
      </p>
      <h3 className="relative mb-8 mt-2 text-center text-2xl font-semibold sm:text-3xl">
        Payment Breakdown
      </h3>
      <div className="relative flex h-3.5 gap-1.5 rounded-full bg-white/10 p-0.5">
        <div className={`${seg} opacity-50 ${shown ? "w-[10%]" : "w-0"}`} />
        <div className={`${seg} opacity-75 ${shown ? "w-[50%]" : "w-0"}`} />
        <div className={`${seg} ${shown ? "w-[40%]" : "w-0"}`} />
      </div>
      <div className="relative mt-8 grid gap-4 sm:grid-cols-3">
        {breakdown.map(([n, l, c]) => (
          <div
            key={n}
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-5 text-center backdrop-blur transition hover:border-[var(--uh-accent)]"
          >
            <b className="block text-5xl font-semibold text-white">{n}</b>
            <small className="mt-2 block text-[13px] leading-normal text-white/65">
              {l}
            </small>
            <span className="mt-3 inline-block rounded-full px-3 py-1 text-[11px] font-medium text-[var(--uh-accent)] ring-1 ring-[var(--uh-accent)]">
              {c}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProcessSection() {
  return (
    <section
      id="process"
      style={theme}
      className="relative overflow-hidden bg-[var(--uh-soft)] px-4 py-16 sm:px-6 md:py-28"
    >
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[color-mix(in_srgb,var(--uh-accent)_14%,transparent)] blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-[40%] h-72 w-72 rounded-full bg-[color-mix(in_srgb,var(--uh-accent)_10%,transparent)] blur-3xl" />

      <div className="relative mx-auto max-w-[1080px]">
        <div className="flex items-center justify-center gap-4 text-sm font-medium uppercase tracking-[0.3em] text-[var(--uh-accent)]">
          <span className="h-px w-10 bg-[var(--uh-accent)]" /> How we work
          <span className="h-px w-10 bg-[var(--uh-accent)]" />
        </div>
        <h2 className="mb-4 mt-4 text-center text-[clamp(30px,5vw,52px)] font-semibold leading-tight text-[var(--uh-ink)]">
          Our <span className="text-[var(--uh-accent)]">Execution</span> Process
        </h2>
        <p className="mx-auto mb-10 max-w-[560px] text-center leading-[1.7] text-[var(--uh-text)]">
          A clear, transparent journey from booking to handover, with a 10-year
          warranty on modular units.
        </p>

        <div className="mx-auto mb-16 grid max-w-[760px] divide-y divide-[var(--uh-line)] rounded-2xl border border-[var(--uh-line)] bg-white shadow-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map(([a, b]) => (
            <div key={b} className="px-4 py-5 text-center">
              <b className="block text-2xl font-semibold text-[var(--uh-accent)]">
                {a}
              </b>
              <span className="text-[13px] text-[var(--uh-mute)]">{b}</span>
            </div>
          ))}
        </div>

        <div className="grid gap-10">
          {phases.map((p, i) => (
            <Reveal
              key={p.title}
              className={`relative ${
                i < phases.length - 1
                  ? "after:absolute after:left-1/2 after:top-full after:h-10 after:border-l-2 after:border-dashed after:border-[#f4b9b1] after:content-['']"
                  : ""
              }`}
            >
              <div className="group relative grid overflow-hidden rounded-3xl border border-[var(--uh-line)] bg-white shadow-[0_10px_40px_-15px_rgba(249,91,72,0.25)] transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_25px_60px_-15px_rgba(249,91,72,0.4)] md:grid-cols-[2fr_3fr]">
                <div className={i % 2 === 1 ? "md:order-2" : ""}>
                  <PhaseImage src={p.img} alt={p.alt} n={i + 1} />
                </div>
                <div className="relative p-6 sm:p-9">
                  <span className="pointer-events-none absolute right-6 top-3 select-none text-[96px] font-bold leading-none text-transparent [-webkit-text-stroke:1.5px_#f6d9d4]">
                    0{i + 1}
                  </span>
                  <span
                    className={`relative inline-block rounded-full border px-3.5 py-1 text-[12.5px] font-medium ${
                      p.free
                        ? "border-[var(--uh-line)] text-[var(--uh-mute)]"
                        : "border-[var(--uh-accent)] bg-[color-mix(in_srgb,var(--uh-accent)_10%,white)] text-[var(--uh-accent)]"
                    }`}
                  >
                    {p.pay}
                  </span>
                  <h3 className="relative mb-5 mt-3 text-2xl font-semibold text-[var(--uh-ink)] sm:text-[28px]">
                    {p.title}
                  </h3>
                  <ul className="relative grid gap-3.5">
                    {p.points.map((t, k) => (
                      <li
                        key={k}
                        className="relative pl-8 text-[15px] leading-[1.7] text-[var(--uh-text)] before:absolute before:left-0 before:top-[3px] before:grid before:h-5 before:w-5 before:place-items-center before:rounded-full before:bg-[var(--uh-accent)] before:text-[11px] before:text-white before:content-['✓']"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                  {p.parallel && (
                    <div className="relative mt-6 flex flex-wrap items-center gap-2 border-t border-dashed border-[var(--uh-line)] pt-4 text-[12.5px] text-[var(--uh-mute)]">
                      <span className="mr-1 inline-block h-2 w-2 animate-pulse rounded-full bg-[var(--uh-accent)]" />
                      Running in parallel:
                      {p.parallel.map((x) => (
                        <span
                          key={x}
                          className="rounded-full bg-[var(--uh-soft)] px-3 py-1 font-medium text-[var(--uh-ink)]"
                        >
                          {x}
                        </span>
                      ))}
                    </div>
                  )}
                  {p.warranty && (
                    <>
                      <div className="relative mt-6 grid gap-3 sm:grid-cols-3">
                        {p.warranty.map((w) => (
                          <div
                            key={w.period}
                            className={`rounded-2xl border p-3 shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${w.box}`}
                          >
                            <strong
                              className={`block text-[18px] font-semibold ${w.num}`}
                            >
                              {w.period}
                            </strong>
                            <span
                              className={`mt-1 block text-sm font-semibold ${w.head}`}
                            >
                              {w.title}
                            </span>
                            <span
                              className={`mt-1 block text-[13px] leading-normal ${w.text}`}
                            >
                              {w.desc}
                            </span>
                          </div>
                        ))}
                      </div>
                      <p className="relative mt-3 text-xs text-[var(--uh-mute)]">
                        * All warranty periods start from the date of project
                        handover.
                      </p>
                    </>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <PaymentBreakdown />

        <div className="mt-14 text-center">
          <Link
            href="/contactus"
            className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#ff7a66,var(--uh-accent))] px-10 py-4 font-medium text-white shadow-[0_12px_30px_-8px_rgba(249,91,72,0.7)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-8px_rgba(249,91,72,0.8)]"
          >
            Get Free Estimate <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
