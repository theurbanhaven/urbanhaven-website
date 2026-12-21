import type { Metadata } from "next";
import Navbar from "@/app/components/layout/Navbar";
import Footer from "@/app/components/layout/Footer";
import BlogIndex from "./BlogIndex";
import { site } from "./extra";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: "Blog | UrbanHaven Interior Design Tips & Ideas",
  description:
    "Interior design ideas, budget planning guides and home improvement tips from UrbanHaven in Delhi NCR.",
  alternates: { canonical: "/blog" }
};
export default function BlogPage() {
  return (
    <div className="flex flex-col">
      <div className="py-8">
        <Navbar />
      </div>
      <BlogIndex />
      <Footer />
    </div>
  );
}
