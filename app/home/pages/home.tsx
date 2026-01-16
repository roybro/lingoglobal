import { Navbar } from "~/_shared/client/components/navbar";
import { Footer } from "~/_shared/client/components/footer";
import { Hero, Courses, Highlights, CTA } from "~/home/client/components";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Courses />
        <Highlights />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
