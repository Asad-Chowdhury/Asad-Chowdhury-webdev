import Contact from "@/components/Contact";
import FeaturedProjects from "@/components/FeaturedProjects";
import Footer from "@/components/Footer";
import GithubActivity from "@/components/GithubActivity";
import Hero from "@/components/Hero";
import InProgressProjects from "@/components/InProgressProjects";
import TechMarquee from "@/components/Marquee";
import Navbar from "@/components/Navbar";
import Skills from "@/components/Skills";
import WhyHireMe from "@/components/WhyHireMe";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050816] text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <TechMarquee />
        <WhyHireMe />
        <Skills />
        <FeaturedProjects />
        <GithubActivity />
        <InProgressProjects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
