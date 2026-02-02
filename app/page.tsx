'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [showIntro, setShowIntro] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Auto-transition after 4 seconds
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, 4000);

    const transitionTimer = setTimeout(() => {
      setShowIntro(false);
    }, 5000);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(fadeTimer);
      clearTimeout(transitionTimer);
    };
  }, []);

  const skipIntro = () => {
    setFadeOut(true);
    setTimeout(() => setShowIntro(false), 1000);
  };

  // INTRO SCREEN
  if (showIntro) {
    return (
      <div className={`fixed inset-0 bg-black text-white overflow-hidden transition-opacity duration-1000 ${fadeOut ? 'opacity-0' : 'opacity-100'}`}>
        {/* Vintage radio static noise overlay */}
        <div className="absolute inset-0 opacity-5 pointer-events-none mix-blend-overlay"
          style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' /%3E%3C/svg%3E")',
            animation: 'noise 0.2s infinite'
          }}
        />
        
        {/* Red vignette that follows mouse */}
        <div 
          className="absolute inset-0 opacity-40 transition-all duration-500"
          style={{
            background: `radial-gradient(circle 800px at ${mousePosition.x}px ${mousePosition.y}px, #8b0000 0%, #4a0000 20%, transparent 60%)`
          }}
        />

        {/* Vintage dial lines */}
        <div className="absolute inset-0 pointer-events-none opacity-10"
          style={{
            backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 50px, #dc2626 50px, #dc2626 51px)'
          }}
        />

        {/* Intro Section */}
        <section className="relative flex flex-col items-center justify-center min-h-screen px-4">
          
          {/* Decorative vintage frame corners */}
          <div className="absolute top-20 left-20 w-32 h-32 border-t-4 border-l-4 border-red-800 opacity-50 animate-fade-in"></div>
          <div className="absolute top-20 right-20 w-32 h-32 border-t-4 border-r-4 border-red-800 opacity-50 animate-fade-in"></div>
          <div className="absolute bottom-20 left-20 w-32 h-32 border-b-4 border-l-4 border-red-800 opacity-50 animate-fade-in"></div>
          <div className="absolute bottom-20 right-20 w-32 h-32 border-b-4 border-r-4 border-red-800 opacity-50 animate-fade-in"></div>

          {/* Main title */}
          <div className="relative mb-8">
            <h1 className="text-6xl md:text-8xl font-bold tracking-wider text-center radio-text">
              Angela Xavier
            </h1>
            {/* Shadow/outline effect */}
            <h1 className="absolute top-0 left-0 text-6xl md:text-8xl font-bold tracking-wider text-center text-red-900 -z-10"
              style={{ transform: 'translate(4px, 4px)' }}>
              Angela Xavier
            </h1>
          </div>
          
          {/* Vintage broadcast bars */}
          <div className="flex gap-2 mb-8">
            <div className="h-1 w-16 bg-red-600 animate-pulse"></div>
            <div className="h-1 w-24 bg-red-700"></div>
            <div className="h-1 w-16 bg-red-600 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
          </div>

          <p className="text-sm md:text-lg text-gray-400 tracking-[0.3em] font-light text-center">
            SOFTWARE ENGINEER • CREATOR<br />CREATIVE COMPUTING & AI
          </p>

          {/* Skip button */}
          <button 
            onClick={skipIntro}
            className="absolute bottom-10 right-10 text-gray-500 hover:text-red-500 transition-colors duration-300 text-sm tracking-wider"
          >
            SKIP →
          </button>

        </section>

        <style jsx>{`
          .radio-text {
            text-shadow: 
              0 0 10px #dc2626,
              0 0 20px #7f1d1d,
              0 0 30px #450a0a;
            animation: radioFlicker 4s infinite;
          }

          @keyframes noise {
            0%, 100% { transform: translate(0, 0); }
            10% { transform: translate(-5%, -5%); }
            20% { transform: translate(-10%, 5%); }
            30% { transform: translate(5%, -10%); }
            40% { transform: translate(-5%, 15%); }
            50% { transform: translate(-10%, 5%); }
            60% { transform: translate(15%, 0); }
            70% { transform: translate(0, 10%); }
            80% { transform: translate(-15%, 0); }
            90% { transform: translate(10%, 5%); }
          }

          @keyframes radioFlicker {
            0%, 100% { opacity: 1; }
            41% { opacity: 1; }
            42% { opacity: 0.8; }
            43% { opacity: 1; }
            45% { opacity: 0.9; }
            46% { opacity: 1; }
          }

          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 0.5; }
          }

          .animate-fade-in {
            animation: fadeIn 1.5s ease-in;
          }
        `}</style>
      </div>
    );
  }

  // MAIN FRONTPAGE
  return (
    <main className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Background effects */}
      <div 
        className="absolute inset-0 opacity-30 transition-all duration-500"
        style={{
          background: `radial-gradient(circle 800px at ${mousePosition.x}px ${mousePosition.y}px, #8b0000 0%, #4a0000 20%, transparent 60%)`
        }}
      />

      {/* Navigation Bar */}
      <nav className="relative z-50 bg-black/80 backdrop-blur-sm border-b border-red-900/30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="flex flex-col hover:opacity-80 transition-opacity">
            <span className="text-xl font-bold tracking-wider text-red-500">Angela Xavier</span>
            <span className="text-xs text-gray-500 tracking-widest">SOFTWARE ENGINEER • CREATOR • CREATIVE COMPUTING & AI</span>
          </Link>

          <div className="flex gap-8 items-center">
            <Link href="/about" className="text-gray-400 hover:text-red-500 transition-colors duration-300 tracking-wider text-sm">ABOUT</Link>
            <Link href="/projects" className="text-gray-400 hover:text-red-500 transition-colors duration-300 tracking-wider text-sm">PROJECTS</Link>
            <Link href="/skills" className="text-gray-400 hover:text-red-500 transition-colors duration-300 tracking-wider text-sm">SKILLS</Link>
            <Link href="/contact" className="text-gray-400 hover:text-red-500 transition-colors duration-300 tracking-wider text-sm">CONTACT</Link>

            <a href="https://github.com/Akawii" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-gray-400 hover:text-red-500 transition-colors duration-300">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.09-.744.083-.729.083-.729 1.205.085 1.84 1.236 1.84 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.775.418-1.305.762-1.605-2.665-.3-5.467-1.332-5.467-5.93 0-1.31.468-2.381 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.958-.266 1.98-.399 3-.405 1.02.006 2.042.139 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.839 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.81 1.102.81 2.222 0 1.606-.015 2.896-.015 3.286 0 .315.21.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
              </svg>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6">
        <div className="max-w-4xl text-center">
          <h2 className="text-5xl md:text-7xl font-bold mb-6 text-red-500" style={{
            textShadow: '0 0 20px rgba(220, 38, 38, 0.5)'
          }}>
            Building the Future
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 mb-12 leading-relaxed">
            Software engineer specializing in creative computing and AI-driven solutions.
            Bridging the gap between technology and creativity.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/projects" className="group relative px-8 py-4 bg-red-600 hover:bg-red-700 transition-all duration-300 tracking-wider overflow-hidden">
              <span className="relative z-10">VIEW WORK</span>
            </Link>
            <Link href="/contact" className="group relative px-8 py-4 border-2 border-red-600 hover:bg-red-600 transition-all duration-300 tracking-wider">
              <span className="relative z-10">GET IN TOUCH</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}