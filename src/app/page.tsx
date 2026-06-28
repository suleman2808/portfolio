import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Work from "@/components/sections/Work";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/ui/Footer";

export default function Home() {
  return (
    <main className="flex flex-col w-full relative">
      <Hero />
      <About />
      <Work />
      <Contact />
      <Footer />
    </main>
  );
}
