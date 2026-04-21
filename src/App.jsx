import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-background min-h-screen text-white font-sans antialiased selection:bg-primary/30 relative">
      {/* Global Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-[20%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 right-[20%] w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[120px]"></div>
      </div>

      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <footer className="py-12 border-t border-white/5 text-center relative z-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} <span className="text-white font-medium">Jayanthika.</span> Built with passion and React.
          </p>
          <div className="flex gap-8">
            <a href="#home" className="text-xs uppercase tracking-widest text-gray-500 hover:text-white transition-colors">Home</a>
            <a href="#about" className="text-xs uppercase tracking-widest text-gray-500 hover:text-white transition-colors">About</a>
            <a href="#projects" className="text-xs uppercase tracking-widest text-gray-500 hover:text-white transition-colors">Projects</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

