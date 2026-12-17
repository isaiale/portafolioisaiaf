import './App.css';
import Navbar from './components/Navbar';
import AboutPage from './pages/AboutPage';
import HeroSection from './pages/HeroSection';
import Footer from './components/Footer';
import { Chatbot } from './components/Chatbot';
import Projects from './components/Projects';
import { ExperienceSection } from './components/Xperience';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-bg text-text">
      <Navbar />
      <main className="flex-1 pt-16">
        <div id="hero" className="scroll-mt-20">
          <HeroSection />
        </div>
        <div id="projects" className="scroll-mt-20">
          <Projects />
        </div>
        <div id="experience" className="scroll-mt-20">
          <ExperienceSection />
        </div>
        <div id="about" className="scroll-mt-20">
          <AboutPage />
        </div>
      </main>
      <div id="contact" className="scroll-mt-20">
        <Footer />
      </div>
      <Chatbot />
    </div>
  );
}

export default App;