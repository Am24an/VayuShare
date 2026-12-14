import "./App.css";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Features from "./components/Features.jsx";
import Screenshots from "./components/Screenshots.jsx";
import HowTo from "./components/HowTo.jsx";
import Videos from "./components/Videos.jsx";
import Reviews from "./components/Reviews.jsx";
import Faq from "./components/Faq.jsx";
import Cta from "./components/Cta.jsx";
import Footer from "./components/Footer.jsx";
import PopupManager from "./components/PopupManager.jsx";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex="-1">
        <Hero />
        <Features />
        <Screenshots />
        <HowTo />
        <Videos />
        <Reviews />
        <Faq />
        <Cta />
      </main>
      <Footer />
      <PopupManager />
    </>
  );
}
