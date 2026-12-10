'use client';

import { motion } from 'framer-motion';
import { Download } from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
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

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid md:grid-cols-2 gap-12 items-center mb-8"
    >
      {/* Left Content */}
      <div className="space-y-6">
        <motion.p 
          variants={itemVariants}
          className="text-[#64ffda] font-mono"
        >
          Software Developer
        </motion.p>
        
        <motion.h2 
          variants={itemVariants}
          className="text-5xl md:text-7xl font-bold leading-tight"
        >
          Allo i&apos;m{' '}
          <span className="text-[#64ffda]">farhan aqsal</span>
        </motion.h2>
        
        <motion.p 
          variants={itemVariants}
          className="text-[#8892b0] text-lg leading-relaxed max-w-lg"
        >
          I excel at crafting elegant digital experiences and I am proficient 
          in various programming languages and technologies.
        </motion.p>

        <motion.div 
          variants={itemVariants}
          className="flex flex-col items-center gap-9 pt-3 md:flex-row md:items-center md:gap-4"
        >
          <button className="border border-[#64ffda] text-[#64ffda] px-8 py-3 rounded-full font-mono hover:bg-[#64ffda] hover:text-[#0a0a0f] transition-all flex items-center gap-2">
            <Download size={18} />
            DOWNLOAD CV
          </button>
          
          <div className="flex gap-4">
            <a 
              href="https://github.com/username-anda" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-10 h-10 flex items-center justify-center rounded-full border border-[#64ffda] text-[#64ffda] hover:bg-[#64ffda] hover:text-[#0a0a0f] transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/></svg>
            </a>
            
            <a 
              href="https://linkedin.com/in/username-anda" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-10 h-10 flex items-center justify-center rounded-full border border-[#64ffda] text-[#64ffda] hover:bg-[#64ffda] hover:text-[#0a0a0f] transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            
            <a 
              href="https://instagram.com/username-anda" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-10 h-10 flex items-center justify-center rounded-full border border-[#64ffda] text-[#64ffda] hover:bg-[#64ffda] hover:text-[#0a0a0f] transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            
            <a 
              href="https://wa.me/6285156101598" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-10 h-10 flex items-center justify-center rounded-full border border-[#64ffda] text-[#64ffda] hover:bg-[#64ffda] hover:text-[#0a0a0f] transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/></svg>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Right Content - Image with Rotating Dashed Circles */}
      <motion.div 
        variants={itemVariants}
        className="relative flex justify-center items-center"
      >
        <div className="relative w-80 h-80 md:w-96 md:h-96">
          
          {/* Glow Effect */}
          <div className="absolute inset-0 rounded-full bg-[#64ffda]/10 blur-3xl -z-20"></div>

          {/* Lingkaran dengan Pola Panjang-Pendek */}
          <svg
            className="absolute inset-0 w-full h-full animate-spin-slow"
            viewBox="0 0 100 100"
            style={{ zIndex: 10 }}
          >
            {/* Garis Panjang */}
            <circle
              cx="50"
              cy="50"
              r="46"
              fill="none"
              stroke="#64ffda"
              strokeWidth="0.8"
              strokeDasharray="15 25"
              strokeLinecap="round"
            />
            
            {/* Garis Pendek */}
            <circle
              cx="50"
              cy="50"
              r="46"
              fill="none"
              stroke="#64ffda"
              strokeWidth="0.8"
              strokeDasharray="5 35"
              strokeDashoffset="15"
              strokeLinecap="round"
              opacity="0.7"
            />
          </svg>

          {/* Container Foto - Bulat Sempurna */}
          <div 
            className="absolute rounded-full overflow-hidden"
            style={{ 
              width: '80%', 
              height: '85%',
              top: '2%',
              left: '12%',
              zIndex: 20,
            }}
          >
            <img
              src="/images/mapict.png"
              alt="Farhan Aqsal"
              className="w-full h-full object-cover"
              style={{ aspectRatio: '1/1' }}
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}