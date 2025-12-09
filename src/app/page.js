import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Services from "./components/Services";
import Products from "./components/Products";
import Newsletter from "./components/Newsletter";
import About from "./components/About";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <Services />
        <Products />
        <Newsletter />
        <About />
      </main>
      <Footer />
    </>
  );
}
