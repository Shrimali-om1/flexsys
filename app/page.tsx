import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import About from "@/components/About";
import Products from "@/components/Products";
import WhyUs from "@/components/WhyUs";
import Industries from "@/components/Industries";
import Network from "@/components/Network";
import Process from "@/components/Process";
import CTABand from "@/components/CTABand";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Nav />
      <Hero />
      <Ticker />
      <About />
      <Products />
      <WhyUs />
      <Industries />
      <Network />
      <Process />
      <CTABand />
      <Contact />
      <Footer />
    </>
  );
}
