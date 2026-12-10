'use client';

import { motion } from 'framer-motion';

const services = [
  {
    num: '01',
    title: 'Web Development',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque consequat, faucibus et, et.',
  },
  {
    num: '02',
    title: 'UI/UX Design',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque consequat, faucibus et, et.',
  },
  {
    num: '03',
    title: 'Logo Design',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque consequat, faucibus et, et.',
  },
  {
    num: '04',
    title: 'SEO',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque consequat, faucibus et, et.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function Services() {
  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="py-8 md:py-16"
    >
      {/* Grid Services */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {services.map((item, index) => {
          return (
            <motion.div
              variants={itemVariants}
              key={index}
              className="group border-b border-[#1e2d3d] pb-8 md:pb-12"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-4xl md:text-5xl font-mono font-bold stroke-text">
                  {item.num}
                </span>
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white flex items-center justify-center group-hover:bg-[#64ffda] transition-colors duration-300">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#0a0a0f"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="group-hover:rotate-45 transition-transform duration-300"
                  >
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </svg>
                </div>
              </div>

              <h3 className="text-2xl md:text-3xl font-mono font-bold text-white mb-4">
                {item.title}
              </h3>

              <p className="text-[#8892b0] text-sm md:text-base leading-relaxed font-mono">
                {item.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}