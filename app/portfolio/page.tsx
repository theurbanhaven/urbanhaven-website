import type { Metadata } from "next";
import Navbar from "@/app/components/layout/Navbar";
import Footer from "../components/layout/Footer";
import PortfolioSection from "./portfolioSection";

export const metadata: Metadata = {
  title: "Portfolio | UrbanHaven Interior Designers in Delhi & Noida",
  description:
    "Explore UrbanHaven's completed home interior projects across Delhi NCR: modular kitchens, wardrobes, living rooms and full-home interiors.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <div className="flex flex-col">
      <section className="w-full py-8">
        <Navbar />
      </section>
      <section className="w-full">
        <PortfolioSection />
      </section>
      <section className="w-full">
        <Footer />
      </section>
    </div>
  );
}