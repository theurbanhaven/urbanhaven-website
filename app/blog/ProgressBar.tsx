"use client";

import { useEffect, useState } from "react";

export default function ProgressBar() {
  const [w, setW] = useState(0);
  useEffect(() => {
    const f = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setW(h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0);
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <div className="fixed left-0 top-0 z-[90] h-1 w-full bg-transparent">
      <div
        className="h-full bg-[linear-gradient(90deg,#ff8a78,#f95b48)]"
        style={{ width: `${w}%` }}
      />
    </div>
  );
}
