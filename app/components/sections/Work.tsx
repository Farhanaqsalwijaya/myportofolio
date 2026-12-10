'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const projects = [
  {
    num: '01',
    title: 'Frontend Project',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque consequat, faucibus et, et.',
    tech: ['HTML 5', 'CSS 3', 'JavaScript'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    image: '/images/project1.png',
  },
  {
    num: '02',
    title: 'Full Stack Project',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque consequat, faucibus et, et.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    image: '/images/project2.png',
  },
  {
    num: '03',
    title: 'Mobile App Design',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque consequat, faucibus et, et.',
    tech: ['React Native', 'Firebase', 'Redux'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    image: '/images/project3.png',
  },
];

export default function Work() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const currentProject = projects[currentIndex];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="py-8 md:py-16"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Content */}
        <motion.div
          key={currentProject.num}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Nomor Project */}
          <h2 className="text-6xl md:text-7xl font-mono font-bold stroke-text mb-4">
            {currentProject.num}
          </h2>

          {/* Judul */}
          <h3 className="text-3xl md:text-4xl font-bold font-mono mb-6">
            {currentProject.title}
          </h3>

          {/* Deskripsi */}
          <p className="text-[#8892b0] font-mono text-sm md:text-base leading-relaxed mb-6">
            {currentProject.description}
          </p>

          {/* Teknologi */}
          <div className="flex flex-wrap gap-3 mb-8">
            {currentProject.tech.map((t, index) => (
              <span
                key={index}
                className="text-[#64ffda] font-mono text-sm md:text-base"
              >
                {t}
                {index < currentProject.tech.length - 1 && ','}
              </span>
            ))}
          </div>

          {/* Divider */}
          <div className="border-b border-[#1e2d3d] mb-8"></div>

          {/* Tombol Link */}
          <div className="flex gap-4">
            <a
              href={currentProject.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center rounded-full bg-[#1e2d3d] text-white hover:bg-[#64ffda] hover:text-[#0a0a0f] transition-all"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
            </a>
            <a
              href={currentProject.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center rounded-full bg-[#1e2d3d] text-white hover:bg-[#64ffda] hover:text-[#0a0a0f] transition-all"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
              </svg>
            </a>
          </div>
        </motion.div>

        {/* Right Content - Image Slider */}
        <motion.div
          key={currentProject.num + '-image'}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="relative"
        >
          <div className="relative w-full aspect-[4/3] bg-[#1e2d3d] rounded-lg overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentIndex}
                src={currentProject.image}
                alt={currentProject.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
          </div>

          {/* Tombol Navigasi Slider */}
          <div className="flex gap-3 mt-6 justify-end">
            <button
              onClick={goToPrev}
              className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-[#64ffda] text-[#0a0a0f] rounded hover:bg-opacity-80 transition-all"
              aria-label="Previous project"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
            <button
              onClick={goToNext}
              className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-[#64ffda] text-[#0a0a0f] rounded hover:bg-opacity-80 transition-all"
              aria-label="Next project"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}