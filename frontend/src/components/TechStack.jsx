import React from 'react';
import { motion } from 'framer-motion';

const techs = [
  { name: 'HTML5', gradient: 'from-orange-400 to-orange-600' },
  { name: 'CSS3', gradient: 'from-blue-400 to-blue-600' },
  { name: 'JavaScript', gradient: 'from-yellow-400 to-yellow-600' },
  { name: 'React', gradient: 'from-cyan-400 to-cyan-600' },
  { name: 'Node.js', gradient: 'from-green-500 to-green-700' },
  { name: 'Express', gradient: 'from-gray-600 to-gray-800' },
  { name: 'MongoDB', gradient: 'from-green-400 to-green-600' },
  { name: 'MySQL', gradient: 'from-blue-500 to-blue-700' },
  { name: 'Java', gradient: 'from-red-500 to-red-700' },
  { name: 'Spring Boot', gradient: 'from-green-600 to-green-800' },
  { name: 'AWS', gradient: 'from-blue-400 to-blue-600' },
  { name: 'Azure', gradient: 'from-blue-400 to-blue-600' },
  { name: 'Hostinger', gradient: 'from-blue-400 to-blue-600' },

];


const TechStack = () => {
  // Duplicate the array for seamless loop
  const duplicatedTechs = [...techs, ...techs];

  return (
    <section className="py-16 bg-[var(--color-surface)] border-y border-[var(--color-border)] overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-[var(--color-text-main)]">Technologies We Master</h2>
        </div>
        
        <div className="relative">
          {/* Gradient overlays for fade effect - updated to match surface color */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[var(--color-surface)] to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[var(--color-surface)] to-transparent z-10" />
          
          <div className="flex py-4 gap-6 overflow-hidden">
            <motion.div
              className="flex gap-6 shrink-0"
              animate={{
                x: [0, -50 * techs.length],
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 20,
                  ease: "linear",
                },
              }}
            >
              {duplicatedTechs.map((tech, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className={`
                    group relative flex items-center justify-center
                    min-w-[140px] px-6 py-4 rounded-xl
                    bg-[var(--color-surface)] border border-[var(--color-primary)]/30
                    shadow-lg hover:shadow-[0_0_15px_rgba(var(--color-primary-rgb),0.5)]
                    hover:border-[var(--color-primary)]
                    transition-all duration-300
                    cursor-pointer
                  `}
                >
                  <span className="font-bold text-lg text-[var(--color-text-main)] group-hover:text-[var(--color-primary)] transition-colors duration-300">
                    {tech.name}
                  </span>
                  
                  {/* Subtle shine effect on hover */}
                  <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 bg-gradient-to-r from-transparent via-[var(--color-primary)]/10 to-transparent transition-opacity duration-300 pointer-events-none" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
