'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function About() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <main className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-5 pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' /%3E%3C/svg%3E")',
        }}
      />
      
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
            <Link href="/about" className="text-red-500 border-b-2 border-red-500 transition-colors duration-300 tracking-wider text-sm pb-1">ABOUT</Link>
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

      {/* About Content */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Page Title with Arrow */}
          <div className="mb-16 relative">
            <h1 className="text-6xl md:text-8xl font-bold mb-4 text-red-500" style={{
              textShadow: '0 0 20px rgba(220, 38, 38, 0.5)'
            }}>
              About Me
            </h1>
            <div className="h-1 w-32 bg-red-600"></div>
            
            {/* "Yep that's me" annotation - only visible on larger screens */}
            <div className="hidden md:block absolute left-140 top-30 transform -rotate-8">
              <div className="relative">
                {/* Handwritten text */}
                <p className="text-red-400 text-2xl font-handwriting mb-2" style={{
                  fontFamily: 'cursive',
                  transform: 'rotate(-5deg)'
                }}>
                  Yep that's me
                </p>
                {/* Curved arrow pointing down-left */}
                <svg 
                  className="absolute -bottom-16 left-2" 
                  width="100" 
                  height="80" 
                  viewBox="0 0 100 80"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ transform: 'scaleX(-1)' + 'rotate(245deg)' }}
                >
                  <path 
                    d="M 80 5 Q 50 20, 30 50 L 20 65" 
                    stroke="#ef4444" 
                    strokeWidth="2.5" 
                    fill="none"
                    strokeLinecap="round"
                  />
                  {/* Arrow head */}
                  <path 
                    d="M 20 65 L 15 55 M 20 65 L 30 62" 
                    stroke="#ef4444" 
                    strokeWidth="2.5" 
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Hero Section with Image */}
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {/* Image */}
            <div className="relative">
              <div className="relative aspect-square border-4 border-red-900/50 overflow-hidden">
                <Image 
                  src="/alastor.jpg" 
                  alt="Angela Xavier"
                  fill
                  className="object-cover scale-125"
                />
                {/* Decorative corners */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-red-500"></div>
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-red-500"></div>
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-red-500"></div>
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-red-500"></div>
              </div>
            </div>

            {/* Quick Info */}
            <div className="flex flex-col justify-center space-y-6">
              <div>
                <h3 className="text-red-500 text-sm tracking-widest mb-2">LOCATION</h3>
                <p className="text-2xl text-gray-300">Setúbal, Portugal</p>
              </div>
              <div>
                <h3 className="text-red-500 text-sm tracking-widest mb-2">CURRENT ROLE</h3>
                <p className="text-xl text-gray-300 font-bold">Software Engineer & Creator</p>
                <p className="text-gray-500">Specializing in Creative Computing & AI</p>
              </div>
              <div>
                <h3 className="text-red-500 text-sm tracking-widest mb-2">LANGUAGES</h3>
                <p className="text-gray-300">Portuguese (Native)</p>
                <p className="text-gray-300">English (Fluent)</p>
              </div>
            </div>
          </div>

          {/* Content Grid */}
          <div className="space-y-12">
            {/* Who I Am */}
            <div className="border-l-4 border-red-600 pl-6">
              <h2 className="text-3xl font-bold mb-4 text-red-400">Who I Am</h2>
              <p className="text-lg text-gray-300 leading-relaxed mb-4">
                I'm Angela Xavier, a passionate software engineer from Setúbal, Portugal, driven by the intersection 
                of technology, creativity, and artificial intelligence. My journey in tech began with a fascination 
                for how code could bring ideas to life, and it has evolved into a career dedicated to building 
                innovative solutions that make a real-world impact.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                From robotics and automation to AI-driven applications, I thrive on challenges that push the boundaries 
                of what's possible. I believe technology should be both powerful and accessible, and I'm committed to 
                creating solutions that bridge the gap between complex systems and human needs.
              </p>
            </div>

            {/* Educational Journey */}
            <div className="border-l-4 border-red-600 pl-6">
              <h2 className="text-3xl font-bold mb-6 text-red-400">Educational Journey</h2>
              <div className="space-y-8">
                {/* Professional Course - FIRST */}
                <div className="relative pl-8 border-l-2 border-red-900/50">
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-red-600 rounded-full"></div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-bold text-red-300">Professional Course in IT Systems Management & Programming</h3>
                      <p className="text-gray-400">Escola Básica e Secundária Lima de Freitas</p>
                    </div>
                    <span className="text-gray-500 text-sm whitespace-nowrap ml-4">2018 - 2021</span>
                  </div>
                  <p className="text-gray-300 mt-2">
                    Where it all began. Comprehensive 3-year professional training in computer systems, programming, 
                    and IT management. This is where I discovered my passion for software development and technology.
                  </p>
                </div>

                {/* Specialist Course - SECOND */}
                <div className="relative pl-8 border-l-2 border-red-900/50">
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-red-600 rounded-full"></div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-bold text-red-300">Specialist in Robotic Automation & Industrial Control</h3>
                      <p className="text-gray-400">ATEC - Academia de Formação</p>
                    </div>
                    <span className="text-gray-500 text-sm whitespace-nowrap ml-4">2021 - 2022</span>
                  </div>
                  <p className="text-gray-300 mt-2">
                    Specialized 2-year technical training in robotics, automation systems, and industrial control. 
                    Gained hands-on experience with Arduino, CNC, robotic arms, and automation programming.
                  </p>
                </div>

                {/* Bachelors - THIRD */}
                <div className="relative pl-8 border-l-2 border-red-900/50">
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-red-600 rounded-full"></div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-bold text-red-300">B.Sc. Computer Engineering</h3>
                      <p className="text-gray-400">Instituto Piaget de Almada</p>
                    </div>
                    <span className="text-gray-500 text-sm whitespace-nowrap ml-4">2022 - 2025</span>
                  </div>
                  <p className="text-gray-300 mt-2">
                    Built a strong foundation in computer science, software development, and engineering principles. 
                    Focused on practical applications and real-world problem-solving.
                  </p>
                </div>

                {/* Masters - CURRENT */}
                <div className="relative pl-8">
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-red-600 rounded-full animate-pulse"></div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-bold text-red-300">M.Sc. Creative Computing & Artificial Intelligence</h3>
                      <p className="text-gray-400">IADE - Creative University, Lisbon</p>
                    </div>
                    <span className="text-red-400 text-sm whitespace-nowrap ml-4 font-bold">2025 - Present</span>
                  </div>
                  <p className="text-gray-300 mt-2">
                    Currently pursuing advanced studies in creative computing and AI, exploring the cutting edge of 
                    artificial intelligence, machine learning, and innovative technological applications.
                  </p>
                </div>
              </div>
            </div>

            {/* Experience Highlights */}
            <div className="border-l-4 border-red-600 pl-6">
              <h2 className="text-3xl font-bold mb-6 text-red-400">Professional Experience</h2>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-red-300">Teaching Assistant</h3>
                    <span className="text-gray-500 text-sm">2024 - 2025</span>
                  </div>
                  <p className="text-gray-400 mb-2">Instituto Piaget de Almada</p>
                  <ul className="space-y-1 text-gray-300">
                    <li className="flex items-start">
                      <span className="text-red-500 mr-3">▸</span>
                      <span>Assisted professors in academic activities related to computer engineering</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-500 mr-3">▸</span>
                      <span>Taught programming classes to undergraduate students</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-red-300">Automation Technician</h3>
                    <span className="text-gray-500 text-sm">2021 - 2022</span>
                  </div>
                  <p className="text-gray-400 mb-2">RWA, Lda</p>
                  <ul className="space-y-1 text-gray-300">
                    <li className="flex items-start">
                      <span className="text-red-500 mr-3">▸</span>
                      <span>Maintained and organized electronic equipment</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-500 mr-3">▸</span>
                      <span>Developed automation programs for industrial processes</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-500 mr-3">▸</span>
                      <span>Researched and implemented robotic arm programming</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-red-300">Teaching Assistant</h3>
                    <span className="text-gray-500 text-sm">2018</span>
                  </div>
                  <p className="text-gray-400 mb-2">Edugep, Lda</p>
                  <ul className="space-y-1 text-gray-300">
                    <li className="flex items-start">
                      <span className="text-red-500 mr-3">▸</span>
                      <span>Designed interactive games to introduce children to programming</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-500 mr-3">▸</span>
                      <span>Developed programs for Mbot robots to promote coding education</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Featured Projects */}
            <div className="border-l-4 border-red-600 pl-6">
              <h2 className="text-3xl font-bold mb-6 text-red-400">Featured Work</h2>
              <div className="space-y-6">
                <div className="border border-red-900/30 p-6 hover:border-red-500 transition-colors duration-300">
                  <div className="flex items-start justify-between mb-3 flex-wrap gap-2">
                    <h3 className="text-2xl font-bold text-red-300">MindHaven</h3>
                    <span className="bg-red-600 text-xs px-3 py-1 tracking-wider">FINALIST 2025</span>
                  </div>
                  <p className="text-gray-400 mb-3">National Young Entrepreneurs Competition</p>
                  <p className="text-gray-300 mb-4">
                    Designed an AI-driven mental health support solution combining robotics and a mobile app. 
                    National finalist with presentation at Porto.
                  </p>
                </div>

                <div className="border border-red-900/30 p-6 hover:border-red-500 transition-colors duration-300">
                  <div className="flex items-start justify-between mb-3 flex-wrap gap-2">
                    <h3 className="text-2xl font-bold text-red-300">Robotics Competition</h3>
                    <span className="bg-red-600 text-xs px-3 py-1 tracking-wider">TOP PLACE</span>
                  </div>
                  <p className="text-gray-400 mb-3">Roboparty, Lisbon Games Week 2018</p>
                  <p className="text-gray-300 mb-4">
                    Assembled and programmed a robot to execute specific tasks in a national robotics competition. 
                    Won one of the top places in the competition.
                  </p>
                </div>
              </div>
            </div>

            {/* Volunteering */}
            <div className="border-l-4 border-red-600 pl-6">
              <h2 className="text-3xl font-bold mb-4 text-red-400">Community Impact</h2>
              <p className="text-lg text-gray-300">
                <span className="text-red-400 font-bold">ACNI Setúbal Academy</span> (2022-2023)<br />
                Volunteered to support community initiatives and educational programs, giving back to the 
                community that helped shape my journey in technology.
              </p>
            </div>

            {/* CTA */}
            <div className="pt-8 flex gap-4 flex-wrap">
              <Link href="/projects" className="px-8 py-4 bg-red-600 hover:bg-red-700 transition-colors duration-300 tracking-wider">
                VIEW MY PROJECTS
              </Link>
              <Link href="/contact" className="px-8 py-4 border-2 border-red-600 hover:bg-red-600 transition-colors duration-300 tracking-wider">
                LET'S CONNECT
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}