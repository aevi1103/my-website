import Contact from "@/components/site/Contact";
import Hero from "@/components/site/Hero";
import HeroBackground from "@/components/site/HeroBackground";
import Hobbies from "@/components/site/Hobbies";
import Nav from "@/components/site/Nav";
import Services from "@/components/site/Services";
import Solutions from "@/components/site/Solutions";
import Stack from "@/components/site/Stack";

export default function Home() {
  return (
    <>
      <HeroBackground />
      <Nav />
      <main>
        <Hero />
        <Services />
        <Solutions />
        <Stack />
        <Hobbies />
        <Contact />
      </main>
    </>
  );
}
