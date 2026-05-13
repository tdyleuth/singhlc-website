import Attorneys from "./components/Attorneys";
import Contact from "./components/Contact";
import FirmBio from "./components/FirmBio";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import PracticeAreas from "./components/PracticeAreas";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <FirmBio />
        <PracticeAreas />
        <Attorneys />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
