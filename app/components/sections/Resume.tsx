'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

const tabs = ['Experience', 'Education', 'Skills', 'About me'];

const experienceData = [
  {
    period: '2021 - Present',
    title: 'IT Support',
    company: 'PT. Indomarco Prismatama',
  },
  {
    period: 'Summer 2019',
    title: 'Database Administrator Intern',
    company: 'CV. Codesoft Media Nusantara',
  },
];

const educationData = [
  {
    period: '2025 - 2028',
    title: 'Bachelor of Systems Information',
    company: 'Open University',
  },
  {
    period: '2018 - 2021',
    title: 'Vocational High School',
    company: 'SMK Negeri 1 Lumajang',
  },
];

const skillsData = [
  {
    period: 'Frontend',
    title: 'PHP, Laravel, React, Next.js, TypeScript',
    company: 'Tailwind CSS, Framer Motion',
  },
  {
    period: 'Backend',
    title: 'Node.js, Express, Python',
    company: 'REST API, GraphQL',
  },
  {
    period: 'Database',
    title: 'SQL,PostgreSQL, MongoDB',
    company: 'Firebase, Redis',
  },
  {
    period: 'Tools',
    title: 'Git, Docker, AWS',
    company: 'CorelDraw, AI, Figma, VS Code',
  },
];

const aboutData = [
  {
    period: 'Passion',
    title: 'Building Digital Products',
    company: 'Creating user-friendly experiences',
  },
  {
    period: 'Focus',
    title: 'Clean Code & Best Practices',
    company: 'Writing maintainable solutions',
  },
  {
    period: 'Goal',
    title: 'Continuous Learning',
    company: 'Staying updated with new tech',
  },
  {
    period: 'Values',
    title: 'Teamwork & Collaboration',
    company: 'Working together for success',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

export default function Resume() {
  const [activeTab, setActiveTab] = useState('Experience');

  const getData = () => {
    switch (activeTab) {
      case 'Experience':
        return experienceData;
      case 'Education':
        return educationData;
      case 'Skills':
        return skillsData;
      case 'About me':
        return aboutData;
      default:
        return experienceData;
    }
  };

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="py-8 md:py-16"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 lg:gap-16">
        {/* Left Column - Tabs */}
        <motion.div variants={itemVariants}>
          <h2 className="text-3xl md:text-4xl font-bold font-mono mb-4">
            Why hire me?
          </h2>
          <p className="text-[#8892b0] font-mono text-sm md:text-base mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>

          <div className="flex flex-col gap-3">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`w-full px-6 py-3 rounded font-mono text-sm md:text-base transition-all ${
                  activeTab === tab
                    ? 'bg-[#64ffda] text-[#0a0a0f] font-semibold'
                    : 'bg-[#1e2d3d] text-[#8892b0] hover:bg-[#2a3f5f]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Right Column - Content */}
        <motion.div variants={itemVariants}>
          <h2 className="text-3xl md:text-4xl font-bold font-mono mb-4">
            My {activeTab.toLowerCase()}
          </h2>
          <p className="text-[#8892b0] font-mono text-sm md:text-base mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Scelerisque consequat, faucibus et, et.
          </p>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {getData().map((item, index) => (
              <div
                key={index}
                className="bg-[#1e2d3d] rounded-lg p-6 hover:bg-[#2a3f5f] transition-colors"
              >
                <p className="text-[#64ffda] font-mono text-sm mb-2">
                  {item.period}
                </p>
                <h3 className="text-white font-mono font-bold text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-[#8892b0] font-mono text-sm flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#64ffda]"></span>
                  {item.company}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}