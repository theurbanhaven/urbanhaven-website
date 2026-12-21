import Navbar from "@/app/components/layout/Navbar";
import CTASection1 from "@/app/aboutus/CTASection1";
import Footer from "../components/layout/Footer";
import ProcessSection from "@/app/process/processSection";

export default function Aboutus() {
  return (
    <div className="flex flex-col">
      <section className="w-full py-8">
        <Navbar />
      </section>

      <section className="w-full">
        {" "}
        <ProcessSection />
      </section>

      <section className="w-full">
        <CTASection1 />
      </section>
      <section className="w-full">
        <Footer />
      </section>
    </div>
  );
}
