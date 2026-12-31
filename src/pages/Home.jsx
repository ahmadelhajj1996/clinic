import About from "../components/About";
import Backtop from "../components/Backtop";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import ContactSection from "../components/Map";
import Services from "../components/Services";
import Why from "../components/Why";

function Home() {
  return (
    <>
      <main>
        <Hero />
        <About />
        <Services />
        <Why />
        <ContactSection />
      </main>
      <Footer />
      <Backtop />
    </>
  );
}

export default Home;