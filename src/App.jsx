import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Comentarios from "./components/Comentarios";
import Notas from "./components/Notas";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="overflow-x-hidden font-sans scroll-smooth">
      <Navbar />
      <HeroSection />
      <Comentarios />
      <Notas />
      <Footer />
    </div>
  );
}
