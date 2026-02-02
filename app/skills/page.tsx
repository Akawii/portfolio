'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Skills() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const skills = {
    "Programming Languages": [
      { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "C", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" },
      { name: "C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
      { name: "C#", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg" },
      { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
      { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { name: "PHP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
      { name: "Pascal", icon: "https://i.imgur.com/e9jjW8T.png" },
      { name: "Visual Basic", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/visualbasic/visualbasic-plain.svg" },
    ],
    "Web Development": [
      { name: "HTML/CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Scratch", icon: "https://cdn.worldvectorlogo.com/logos/scratch-cat.svg" },
    ],
    "Database & Backend": [
      { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
      { name: "MariaDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mariadb/mariadb-original.svg" },
      { name: "PhpMyAdmin", icon: "🗄️" },
    ],
    "Development Tools": [
      { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
      { name: "Unity", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/unity/unity-original.svg" },
      { name: "Blender", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/blender/blender-original.svg" },
      { name: "Flutter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" },
    ],
    "Robotics & Automation": [
      { name: "Arduino", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original.svg" },
      { name: "Raspberry Pi", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/raspberrypi/raspberrypi-original.svg" },
      { name: "Mbot", icon: "🤖" },
      { name: "CNC", icon: "⚙️" },
      { name: "Simatic Manager", icon: "🏭" },
    ],
    "AI & Machine Learning": [
      { name: "P5.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/p5js/p5js-original.svg" },
      { name: "ML5.js", icon: "🧠" },
    ],
  };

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
            <Link href="/about" className="text-gray-400 hover:text-red-500 transition-colors duration-300 tracking-wider text-sm">ABOUT</Link>
            <Link href="/projects" className="text-gray-400 hover:text-red-500 transition-colors duration-300 tracking-wider text-sm">PROJECTS</Link>
            <Link href="/skills" className="text-red-500 border-b-2 border-red-500 transition-colors duration-300 tracking-wider text-sm pb-1">SKILLS</Link>
            <Link href="/contact" className="text-gray-400 hover:text-red-500 transition-colors duration-300 tracking-wider text-sm">CONTACT</Link>

            <a href="https://github.com/Akawii" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-gray-400 hover:text-red-500 transition-colors duration-300">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.09-.744.083-.729.083-.729 1.205.085 1.84 1.236 1.84 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.775.418-1.305.762-1.605-2.665-.3-5.467-1.332-5.467-5.93 0-1.31.468-2.381 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.958-.266 1.98-.399 3-.405 1.02.006 2.042.139 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.839 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.81 1.102.81 2.222 0 1.606-.015 2.896-.015 3.286 0 .315.21.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
              </svg>
            </a>
          </div>
        </div>
      </nav>

      {/* Skills Content */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Page Title */}
          <div className="mb-16">
            <h1 className="text-6xl md:text-8xl font-bold mb-4 text-red-500" style={{
              textShadow: '0 0 20px rgba(220, 38, 38, 0.5)'
            }}>
              Skills & Technologies
            </h1>
            <div className="h-1 w-32 bg-red-600"></div>
            <div className="hidden md:block absolute left-330 top-17 transform -rotate-8">
              <div className="relative">
                <p className="text-red-400 text-2xl font-handwriting mb-2" style={{
                  fontFamily: 'cursive',
                  transform: 'rotate(-5deg)'
                }}>
                  Learned, Tested , Survived
                </p>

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

          {/* Skills Grid */}
          <div className="space-y-12">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="border-l-4 border-red-600 pl-6">
                <h2 className="text-3xl font-bold mb-8 text-red-400">{category}</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                  {items.map((skill) => (
                    <div
                      key={skill.name}
                      className="group relative border border-red-900/30 p-6 hover:border-red-500 transition-all duration-300 hover:scale-105 bg-black/50"
                    >
                      <div className="flex flex-col items-center justify-center gap-4">
                        {/* Icon */}
                        <div className="w-16 h-16 flex items-center justify-center">
                          {skill.icon.startsWith('http') ? (
                            <img 
                              src={skill.icon} 
                              alt={skill.name}
                              className="w-full h-full object-contain filter group-hover:drop-shadow-[0_0_10px_rgba(239,68,68,0.5)] transition-all"
                            />
                          ) : (
                            <span className="text-5xl">{skill.icon}</span>
                          )}
                        </div>
                        {/* Name */}
                        <p className="text-center text-gray-300 font-bold tracking-wider text-sm group-hover:text-red-400 transition-colors">
                          {skill.name}
                        </p>
                      </div>
                      
                      {/* Decorative corners on hover */}
                      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-red-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-red-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-red-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-red-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-16 border-l-4 border-red-600 pl-6">
            <h2 className="text-3xl font-bold mb-4 text-red-400">Always Learning</h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              Technology evolves rapidly, and so do I. I'm constantly exploring new tools, frameworks, and 
              technologies to stay at the cutting edge of software engineering and creative computing. 
              From AI and machine learning to robotics and automation, I'm always ready to learn and adapt.
            </p>
          </div>

          {/* CTA */}
          <div className="mt-12 flex gap-4 flex-wrap">
            <Link href="/projects" className="px-8 py-4 bg-red-600 hover:bg-red-700 transition-colors duration-300 tracking-wider">
              SEE MY PROJECTS
            </Link>
            <Link href="/contact" className="px-8 py-4 border-2 border-red-600 hover:bg-red-600 transition-colors duration-300 tracking-wider">
              WORK WITH ME
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}