'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const basePath = '/portfolio';

export default function Projects() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedImageType, setSelectedImageType] = useState<'project' | 'event' | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const [tab, setTab] = useState<'projects' | 'events'>('projects');

  const projects = [
    {
      id: 'cicla',
      title: 'Cicla Project - Smart Locker System',
      year: '2025',
      category: "Master's Degree • Industry Partnership",
      description:
        'Industry partnership project with Cicla during my Masters program.',
      technologies: ['Unity', '3D Modeling', 'IoT', 'Mobile'],
      images: [
        '/projects/cicla/1.png',
        '/projects/cicla/2.png',
        '/projects/cicla/3.png',
        '/projects/cicla/4.png',
        '/projects/cicla/5.png',
        '/projects/cicla/6.png',
        '/projects/cicla/7.png',
      ],
      badge: "MASTER'S PROJECT",
    },
    {
      id: 'projeto-integrador',
      title: 'Projeto Integrador - AI & Mental Health',
      year: '2024',
      category: "Bachelor's Degree • Integrated Project",
      description:
        "Comprehensive integrated project for my Bachelor's in Computer Engineering.",
      technologies: ['Mobile', 'Wearables', 'Robotics', 'IoT'],
      images: [
        '/projects/projeto-integrador/1.png',
        '/projects/projeto-integrador/6.png',
        '/projects/projeto-integrador/3.png',
        '/projects/projeto-integrador/4.png',
        '/projects/projeto-integrador/5.png',
         '/projects/projeto-integrador/2.png',
        '/projects/projeto-integrador/7.png'
      ],
      badge: "BACHELOR'S PROJECT",
    },
    {
      id: 'pap',
      title: 'PAP - Clínica Agreste',
      year: '2021',
      category: 'Professional Course • Final Project',
      description:
        'Final project (PAP) for my Professional Course in IT Systems Management & Programming at Escola Lima de Freitas.',
      technologies: ['Programming', 'Systems Management', 'IT'],
      images: [
        '/projects/pap/1.png',
        '/projects/pap/2.png',
        '/projects/pap/3.png',
        '/projects/pap/4.png',
        '/projects/pap/5.png',
      ],
      badge: 'FINAL PROJECT',
    },
    {
      id: 'roboparty',
      title: 'Roboparty 2018 - Robotics Competition',
      year: '2018',
      category: 'Robotics • Competition',
      description:
        'Participated in the national Roboparty robotics competition at Lisbon Games Week 2018. Assembled and programmed a robot to execute specific tasks, competing against teams from across Portugal. Won one of the top places in the competition.',
      technologies: ['Robotics', 'Programming', 'Mbot'],
      images: [
        '/projects/roboparty/1.jpg',
        '/projects/roboparty/2.jpg',
        '/projects/roboparty/3.jpg',
        '/projects/roboparty/4.jpeg',
      ],
      badge: 'TOP PLACE',
    },
  ];

  const events = [
    {
      id: 'young-entrepreneurs-2025',
      title: 'National Young Entrepreneurs Competition - Finalist 2025',
      year: '2025',
      location: 'National Competition',
      description: 'Finalist at the National Young Entrepreneurs Competition 2025.',
      images: [
        '/projects/events/young-entrepreneurs/1.jpeg',
        '/projects/events/young-entrepreneurs/2.jpeg',
        '/projects/events/young-entrepreneurs/3.jpg',
      ],
    },
    {
      id: 'poptop-2024',
      title: 'PopTop Festival – Guest Speaker',
      year: '2024',
      location: 'PopTop Festival',
      description:
        <>Invited speaker for <em>&quot;Code and Cosplay – When Technology Meets Art&quot;</em>, a talk exploring the intersection of computer engineering, creativity, and cosplay.</>,
      images: [
        '/projects/events/poptop/1.jpeg',
        '/projects/events/poptop/2.jpeg',
        '/projects/events/poptop/3.jpeg',
      ],
    },
    {
      id: 'rootedpt-2024',
      title: 'RootedPT 2024',
      year: '2024',
      location: 'RootedPT',
      description: 'Exhibited work at RootedPT 2024.',
      images: [
        '/projects/events/rootedpt/1.jpeg',
        '/projects/events/rootedpt/2.jpeg',
        '/projects/events/rootedpt/3.jpeg',
        '/projects/events/rootedpt/4.jpeg',
      ],
    },
    {
      id: 'volunteering',
      title: 'Volunteering',
      year: '2022-2023',
      location: 'ACNI Setúbal Academy',
      description: 'Volunteering and community impact photos.',
      images: [
        '/projects/events/volunteering/1.jpg',
        '/projects/events/volunteering/2.jpg',
        '/projects/events/volunteering/3.jpg',
        '/projects/events/volunteering/4.jpg',
      ],
    },
  ];

  const activeProject = projects.find(p => p.id === selectedId);
  const activeEvent = events.find(e => e.id === selectedId);
  const activeContent = selectedImageType === 'event' ? activeEvent : activeProject;

  const openGallery = (id: string, type: 'project' | 'event' = 'project', imageIndex: number = 0) => {
    setSelectedId(id);
    setSelectedImageType(type);
    setSelectedImage(imageIndex);
  };

  const closeGallery = () => {
    setSelectedId(null);
    setSelectedImageType(null);
    setSelectedImage(0);
  };

  const nextImage = () => {
    if (!activeContent) return;
    setSelectedImage((i) => (i + 1) % activeContent.images.length);
  };

  const prevImage = () => {
    if (!activeContent) return;
    setSelectedImage((i) => (i - 1 + activeContent.images.length) % activeContent.images.length);
  };

  return (
    <main className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(circle 800px at ${mousePosition.x}px ${mousePosition.y}px, #8b0000 0%, transparent 60%)`,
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
            <Link href="/projects" className="text-red-500 border-b-2 border-red-500 transition-colors duration-300 tracking-wider text-sm pb-1">PROJECTS</Link>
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

      {/* Content */}
      <section className="relative pt-32 px-6 max-w-7xl mx-auto space-y-16">
        <div className="mb-8">
          <div className="hidden md:block absolute left-60 top-15 transform -rotate-2">
            <div className="relative">
              <p className="text-red-400 text-2xl font-handwriting mb-2" style={{
                fontFamily: 'cursive',
                transform: 'rotate(-5deg)'
              }}>
                Check these out
              </p>

              <svg
                className="absolute -bottom-16 left-15"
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
          <div className="flex items-center gap-6">
            <button
              onClick={() => setTab('projects')}
              className={
                tab === 'projects'
                  ? 'text-red-500 border-b-2 border-red-500 pb-1 text-2xl font-bold tracking-wider'
                  : 'text-gray-400 hover:text-red-500 text-2xl tracking-wider'
              }
            >
              Projects
            </button>

            <span className="text-gray-600">|</span>

            <button
              onClick={() => setTab('events')}
              className={
                tab === 'events'
                  ? 'text-red-500 border-b-2 border-red-500 pb-1 text-2xl font-bold tracking-wider'
                  : 'text-gray-400 hover:text-red-500 text-2xl tracking-wider'
              }
            >
              Events
            </button>
          </div>
        </div>

        {tab === 'projects' && (
          <div className="space-y-16">
            {projects.map(project => (
              <div key={project.id} className="border-l-4 border-red-600 pl-6">
                <h2 className="text-4xl text-red-400 font-bold mb-2">{project.title}</h2>
                <p className="text-gray-500 mb-4">
                  {project.category} • {project.year}
                </p>

                <p className="text-gray-300 mb-6">{project.description}</p>

                {/* Images (show first 4) */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {project.images.slice(0, 4).map((img, i) => (
                    <div
                      key={i}
                      onClick={() => openGallery(project.id, 'project', i)}
                      className="relative aspect-square cursor-pointer overflow-hidden border-2 border-red-900/40 hover:border-red-500"
                    >
                      <Image
                        src={`${basePath}${img}`}
                        alt={`${project.title} image ${i + 1}`}
                        fill
                        sizes="(max-width: 768px) 25vw, 16vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>

                {/* View All button for projects with more than 4 images */}
                {project.images.length > 4 && (
                  <div className="mt-4">
                    <button
                      onClick={() => openGallery(project.id)}
                      className="px-4 py-2 mt-2 bg-red-600 hover:bg-red-700 text-sm font-bold tracking-wider rounded transition-colors"
                    >
                      VIEW ALL
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {tab === 'events' && (
          <div className="space-y-12">
            {events.map(ev => (
              <div key={ev.id} className="border-l-4 border-red-600 pl-6">
                <h2 className="text-4xl text-red-400 font-bold mb-2">{ev.title}</h2>
                <p className="text-gray-500 mb-4">{ev.location} • {ev.year}</p>
                <p className="text-gray-300 mb-6">{ev.description}</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {ev.images.map((img, i) => (
                    <div
                      key={i}
                      onClick={() => openGallery(ev.id, 'event', i)}
                      className="relative aspect-square cursor-pointer overflow-hidden border-2 border-red-900/40 hover:border-red-500"
                    >
                      <Image
                        src={`${basePath}${img}`}
                        alt={`${ev.title} ${i + 1}`}
                        fill
                        sizes="(max-width: 768px) 25vw, 16vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Lightbox */}
      {activeContent && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center">
          <button
            onClick={closeGallery}
            className="absolute top-6 right-6 text-white text-3xl"
          >
            ×
          </button>

          <button onClick={prevImage} className="absolute left-6 text-4xl">‹</button>

          <Image
            src={`${basePath}${activeContent.images[selectedImage]}`}
            alt="Gallery image"
            width={1600}
            height={1000}
            className="object-contain max-h-[85vh]"
          />

          <button onClick={nextImage} className="absolute right-6 text-4xl">›</button>

          <div className="absolute bottom-6 text-sm text-gray-400">
            {selectedImage + 1} / {activeContent.images.length}
          </div>
        </div>
      )}
    </main>
  );
}
