// import React from 'react';
// import { motion } from 'framer-motion';
// import { element } from 'prop-types';
// import { ArrowRight, Terminal } from 'lucide-react';
// import { Link } from 'react-scroll';

// const Hero = () => {
  
//   return (
//     <section id="hero" className="relative min-h-screen flex items-center bg-[var(--color-background)] pt-16 overflow-hidden transition-colors duration-300">
//       {/* Background decoration - Aurora Gradients */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute -top-[30%] -right-[10%] w-[70rem] h-[70rem] rounded-full bg-[var(--color-primary)]/10 blur-[100px]" />
//         <div className="absolute -bottom-[30%] -left-[10%] w-[70rem] h-[70rem] rounded-full bg-[var(--color-secondary)]/10 blur-[100px]" />
//       </div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid md:grid-cols-2 gap-12 items-center">
//         <motion.div
//           initial={{ opacity: 0, x: -50 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.8 }}
//         >
//           <div className="inline-flex items-center px-4 py-2 rounded-full bg-[var(--color-surface)] shadow-sm border border-[var(--color-border)] mb-6">
//             <span className="flex h-2 w-2 rounded-full bg-[var(--color-primary)] mr-2 animate-pulse"></span>
//             <span className="text-sm font-medium text-[var(--color-primary)]">Now Accepting New Projects</span>
//           </div>
          
//           <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-[var(--color-text-main)] mb-6 leading-tight">
//             Building the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)]">Future</span> of Digital.
//           </h1>
          
//           <p className="text-lg md:text-xl text-[var(--color-text-muted)] mb-8 max-w-lg leading-relaxed">
//             We transform ideas into powerful, scalable software solutions. From full-stack web apps to enterprise cloud systems.
//           </p>

//           <div className="flex flex-col sm:flex-row gap-4">
//             <Link
//               to="contact"
//               smooth={true}
//               duration={500}
//               className="inline-flex items-center justify-center px-8 py-3.5 border border-transparent text-base font-medium rounded-xl text-[var(--color-background)] bg-[var(--color-primary)] hover:bg-opacity-90 shadow-[0_0_20px_rgba(var(--color-primary-rgb),0.3)] transition-all cursor-pointer hover:-translate-y-1"
//             >
//               Get Started <ArrowRight className="ml-2 h-5 w-5" />
//             </Link>
//             <Link
//               to="projects"
//               smooth={true}
//               duration={500}
//               className="inline-flex items-center justify-center px-8 py-3.5 border border-[var(--color-border)] text-base font-medium rounded-xl text-[var(--color-text-main)] bg-[var(--color-surface)] hover:bg-[var(--color-accent)] shadow-sm transition-all cursor-pointer hover:-translate-y-1"
//             >
//               View Work
//             </Link>
//           </div>
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0, scale: 0.8 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.8, delay: 0.2 }}
//           className="relative hidden md:block"
//         >
//           <div className="relative rounded-2xl bg-[var(--color-surface)] p-2 shadow-2xl border border-[var(--color-border)] transform rotate-2 hover:rotate-0 transition-all duration-500">
//              <div className="rounded-xl overflow-hidden bg-[var(--color-background)] h-[400px] w-full flex flex-col border border-[var(--color-border)]">
//                 <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--color-border)] bg-[var(--color-surface)]">
//                   <div className="w-3 h-3 rounded-full bg-red-500" />
//                   <div className="w-3 h-3 rounded-full bg-yellow-500" />
//                   <div className="w-3 h-3 rounded-full bg-green-500" />
//                 </div>
//                 <div className="p-6 font-mono text-sm">
//                   <div className="text-green-400">$ npm install technova-solutions</div>
//                   <div className="text-[var(--color-text-muted)] mt-2">Installing dependencies...</div>
//                   <div className="text-[var(--color-primary)] mt-2">✔ Innovation added</div>
//                   <div className="text-[var(--color-primary)]">✔ Scalability configured</div>
//                   <div className="text-[var(--color-primary)]">✔ Success guaranteed</div>
//                   <div className="text-green-400 mt-4">$ start-project</div>
//                   <div className="text-[var(--color-text-main)] mt-2 animate-pulse">_</div>
//                 </div>
//              </div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default Hero;




import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Sparkles, Zap, Code2 } from "lucide-react";
import { Link } from 'react-scroll';

const Hero = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-[var(--color-background)] pt-16 overflow-hidden"
    >
{/* Animated Circular Background */}
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  className="absolute inset-0 overflow-hidden pointer-events-none"
>
  {/* Main Big Circle */}
  <motion.div
    animate={{ scale: [1, 1.2, 1], rotate: [0, 10, 0] }}
    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
    className="absolute -top-[20%] left-[10%] w-[45rem] h-[45rem] rounded-full bg-[var(--color-primary)]/15 blur-[120px]"
  />

  {/* Secondary Circle */}
  <motion.div
    animate={{ y: [0, 40, 0], x: [0, 30, 0], rotate: [0, -8, 0] }}
    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
    className="absolute -bottom-[25%] right-[5%] w-[55rem] h-[55rem] rounded-full bg-[var(--color-secondary)]/10 blur-[140px]"
  />

  {/* Floating Orbs */}
  {[...Array(6)].map((_, i) => (
    <motion.div
      key={i}
      initial={{ opacity: 0 }}
      animate={{
        opacity: [0.2, 0.6, 0.2],
        y: [0, -30, 0],
        x: [0, 20, 0],
        scale: [1, 1.2, 1]
      }}
      transition={{
        duration: 6 + i,
        repeat: Infinity,
        ease: "easeInOut",
        delay: i * 0.5
      }}
      className="absolute w-24 h-24 rounded-full bg-[var(--color-accent)]/10 blur-2xl"
      style={{
        top: `${Math.random() * 80}%`,
        left: `${Math.random() * 80}%`,
      }}
    />
  ))}
</motion.div>



      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full grid md:grid-cols-2 gap-12 items-center"
      >
        {/* LEFT */}
        <div>
          <motion.div variants={fadeUp}>
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-[var(--color-surface)] shadow-sm border border-[var(--color-border)] mb-6">
              <span className="flex h-2 w-2 rounded-full bg-[var(--color-primary)] mr-2 animate-pulse"></span>
              <span className="text-sm font-medium text-[var(--color-primary)]">
                Now Accepting New Projects
              </span>
            </div>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-5xl md:text-7xl font-bold tracking-tight text-[var(--color-text-main)] mb-6 leading-tight"
          >
            Building the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)]">
              Future
            </span>{" "}
            of Digital.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-lg md:text-xl text-[var(--color-text-muted)] mb-8 max-w-lg leading-relaxed"
          >
            We transform ideas into powerful, scalable software solutions.
            From full-stack web apps to enterprise cloud systems.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-4"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="contact"
                smooth
                duration={500}
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl text-[var(--color-background)] bg-[var(--color-primary)] shadow-[0_0_25px_rgba(var(--color-primary-rgb),0.4)] hover:bg-opacity-90 transition cursor-pointer"
              >
                Get Started <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="projects"
                smooth
                duration={500}
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl text-[var(--color-text-main)] border border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-[var(--color-accent)] transition cursor-pointer"
              >
                View Work
              </Link>
            </motion.div>
          </motion.div>
        </div>

{/* RIGHT SIDE TERMINAL CARD */}
<motion.div
  initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
  animate={{ opacity: 1, scale: 1, rotate: 0 }}
  transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
  className="relative hidden md:block"
>
  <motion.div
    whileHover={{ rotate: -1, scale: 1.02 }}
    transition={{ type: "spring", stiffness: 120 }}
    className="relative rounded-2xl bg-[var(--color-surface)] p-2 shadow-2xl border border-[var(--color-border)]"
  >
    
    {/* Terminal Window */}
    <div className="rounded-2xl overflow-hidden bg-slate-950 h-[350px] sm:h-[450px] w-full flex flex-col border border-sky-400/20 relative">

      {/* Terminal Header */}
      <motion.div 
        className="flex items-center gap-2 px-4 py-3 border-b border-sky-400/30 bg-gradient-to-r from-slate-900 to-sky-900/50"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <motion.div whileHover={{ scale: 1.3, rotate: 180 }} className="w-3 h-3 rounded-full bg-red-500 cursor-pointer shadow-lg shadow-red-500/50" />
        <motion.div whileHover={{ scale: 1.3, rotate: 180 }} className="w-3 h-3 rounded-full bg-yellow-500 cursor-pointer shadow-lg shadow-yellow-500/50" />
        <motion.div whileHover={{ scale: 1.3, rotate: 180 }} className="w-3 h-3 rounded-full bg-green-500 cursor-pointer shadow-lg shadow-green-500/50" />
        
        <div className="flex-1 text-center text-xs sm:text-sm text-sky-300/70 font-mono font-semibold">
          programmerce@terminal:~
        </div>
      </motion.div>

      {/* Terminal Content */}
      <motion.div
        className="p-4 sm:p-6 font-mono text-xs sm:text-sm overflow-auto flex-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >

        {/* Command Line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="overflow-hidden whitespace-nowrap text-green-400 flex items-center gap-2"
        >
          <span className="text-sky-400">→</span>
          <span>npm install programmerce-solutions</span>
        </motion.div>

        {/* Installing */}
        <motion.div 
          className="text-sky-300/70 mt-3 flex items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          >
            ⚙
          </motion.span>
          Installing dependencies...
        </motion.div>

        {/* Progress Bar */}
        <motion.div 
          className="w-full bg-slate-800 rounded-full h-2 mt-3 overflow-hidden border border-sky-400/30"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
        >
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 2, delay: 1.4 }}
            className="h-full bg-gradient-to-r from-sky-400 via-purple-500 to-pink-500 shadow-lg shadow-sky-400/50"
          />
        </motion.div>

        {/* Success Messages */}
        <motion.div className="text-green-400 mt-4 flex items-center gap-2" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.8 }}>
          <Sparkles size={14} className="animate-pulse" />
          <span>✓ Innovation added</span>
        </motion.div>

        <motion.div className="text-green-400 flex items-center gap-2 mt-2" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.1 }}>
          <Zap size={14} className="animate-pulse" />
          <span>✓ Scalability configured</span>
        </motion.div>

        <motion.div className="text-green-400 flex items-center gap-2 mt-2" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.4 }}>
          <Code2 size={14} className="animate-pulse" />
          <span>✓ Success guaranteed</span>
        </motion.div>

        {/* Start */}
        <motion.div className="text-cyan-400 mt-6 flex items-center gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.8 }}>
          <span className="text-sky-400">→</span>
          <span>npm start --mode=production</span>
        </motion.div>

        {/* Running */}
        <motion.div className="text-white mt-3 flex items-center gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3 }}>
          <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} className="text-green-400">●</motion.span>
          <span className="text-blue-200">Server running on port 3000</span>
        </motion.div>

      </motion.div>
    </div>

  </motion.div>
</motion.div>

      </motion.div>
    </section>
  );
};

export default Hero;



// import React, { useState, useEffect } from 'react';
// import { motion } from 'framer-motion';
// import { ArrowRight, Code2, Sparkles, Zap, Cpu, Rocket, Star } from 'lucide-react';

// const Hero = () => {
//   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

//   useEffect(() => {
//     const handleMouseMove = (e) => {
//       setMousePosition({
//         x: (e.clientX / window.innerWidth) * 20,
//         y: (e.clientY / window.innerHeight) * 20,
//       });
//     };
//     window.addEventListener('mousemove', handleMouseMove);
//     return () => window.removeEventListener('mousemove', handleMouseMove);
//   }, []);

//   const container = {
//     hidden: { opacity: 0 },
//     show: {
//       opacity: 1,
//       transition: { staggerChildren: 0.15, delayChildren: 0.1 }
//     }
//   };

//   const fadeUp = {
//     hidden: { opacity: 0, y: 40 },
//     show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
//   };

//   const scrollToSection = (id) => {
//     document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
//   };

//   return (
//     <section
//       id="hero"
//       className="relative px-4 py-16 min-h-screen flex items-center bg-gradient-to-br from-slate-950 via-sky-900 to-slate-900 pt-16 overflow-hidden"
//     >
//       {/* Animated Matrix Grid Background */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
//         <motion.div
//           animate={{
//             backgroundPosition: ['0% 0%', '100% 100%'],
//           }}
//           transition={{
//             duration: 20,
//             repeat: Infinity,
//             repeatType: 'reverse',
//             ease: 'linear',
//           }}
//           className="absolute inset-0"
//           style={{
//             backgroundImage: `
//               linear-gradient(90deg, rgba(174, 203, 250, 0.3) 1px, transparent 1px),
//               linear-gradient(0deg, rgba(152, 184, 235, 0.3) 1px, transparent 1px)
//             `,
//             backgroundSize: '60px 60px',
//           }}
//         />
//       </div>

//       {/* Animated Wave Pattern */}
//       <motion.div
//         className="absolute inset-0 opacity-20"
//         animate={{
//           backgroundPosition: ['0% 0%', '100% 100%'],
//         }}
//         transition={{
//           duration: 15,
//           repeat: Infinity,
//           ease: 'linear',
//         }}
//         style={{
//           backgroundImage: 'radial-gradient(circle at center, rgba(56, 189, 248, 0.4) 0%, transparent 50%)',
//           backgroundSize: '200px 200px',
//         }}
//       />

//       {/* Dynamic Gradient Orbs with Parallax */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         className="absolute inset-0 overflow-hidden pointer-events-none"
//       >
//         {/* Main Giant Orb */}
//         <motion.div
//           animate={{ 
//             scale: [1, 1.3, 1], 
//             rotate: [0, 180, 360],
//           }}
//           style={{
//             x: mousePosition.x,
//             y: mousePosition.y,
//           }}
//           transition={{ 
//             duration: 20, 
//             repeat: Infinity, 
//             ease: "easeInOut" 
//           }}
//           className="absolute -top-[30%] left-[5%] w-[40rem] h-[40rem] rounded-full bg-gradient-to-br from-sky-400/20 via-purple-500/20 to-pink-500/20 blur-[100px]"
//         />

//         {/* Secondary Orb */}
//         <motion.div
//           animate={{ 
//             scale: [1, 1.4, 1],
//             rotate: [360, 180, 0],
//           }}
//           style={{
//             x: -mousePosition.x * 0.5,
//             y: -mousePosition.y * 0.5,
//           }}
//           transition={{ 
//             duration: 18, 
//             repeat: Infinity, 
//             ease: "easeInOut" 
//           }}
//           className="absolute -bottom-[20%] right-[0%] w-[50rem] h-[50rem] rounded-full bg-gradient-to-tl from-cyan-500/20 via-sky-400/20 to-indigo-500/20 blur-[120px]"
//         />

//         {/* Floating Animated Orbs */}
//         {[...Array(12)].map((_, i) => (
//           <motion.div
//             key={i}
//             initial={{ opacity: 0 }}
//             animate={{
//               opacity: [0.3, 0.8, 0.3],
//               y: [0, -50, 0],
//               x: [0, Math.sin(i) * 40, 0],
//               scale: [1, 1.5, 1],
//             }}
//             transition={{
//               duration: 6 + i * 0.5,
//               repeat: Infinity,
//               ease: "easeInOut",
//               delay: i * 0.3,
//             }}
//             className="absolute rounded-full blur-2xl"
//             style={{
//               top: `${Math.random() * 80}%`,
//               left: `${Math.random() * 80}%`,
//               width: `${60 + Math.random() * 40}px`,
//               height: `${60 + Math.random() * 40}px`,
//               background: `radial-gradient(circle, rgba(56, 189, 248, ${0.2 + Math.random() * 0.3}) 0%, transparent 70%)`,
//             }}
//           />
//         ))}

//         {/* Floating Tech Icons */}
//         {[Code2, Sparkles, Zap, Cpu, Rocket, Star].map((Icon, i) => (
//           <motion.div
//             key={`icon-${i}`}
//             initial={{ opacity: 0 }}
//             animate={{
//               opacity: [0.2, 0.5, 0.2],
//               y: [0, -30, 0],
//               rotate: [0, 360],
//               scale: [1, 1.2, 1],
//             }}
//             transition={{
//               duration: 10 + i * 2,
//               repeat: Infinity,
//               ease: "easeInOut",
//               delay: i * 1.2,
//             }}
//             className="absolute text-sky-400/30 hidden lg:block"
//             style={{
//               top: `${15 + i * 15}%`,
//               right: `${5 + i * 10}%`,
//             }}
//           >
//             <Icon size={40 + i * 5} />
//           </motion.div>
//         ))}
//       </motion.div>

//       {/* Scanning Lines Effect */}
//       <motion.div
//         animate={{
//           y: ['-100%', '200%'],
//         }}
//         transition={{
//           duration: 8,
//           repeat: Infinity,
//           ease: 'linear',
//         }}
//         className="absolute inset-0 bg-gradient-to-b from-transparent via-sky-400/10 to-transparent pointer-events-none"
//         style={{ height: '200px' }}
//       />

//       <motion.div
//         variants={container}
//         initial="hidden"
//         animate="show"
//         className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid lg:grid-cols-2 gap-8 lg:gap-16 items-center"
//       >
//         {/* LEFT CONTENT */}
//         <div className="text-center lg:text-left space-y-6">
//           {/* Status Badge */}
//           <motion.div variants={fadeUp}>
//             <motion.div 
//               whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(56, 189, 248, 0.4)' }}
//               className="inline-flex mt-10 items-center px-5 py-2.5 rounded-full bg-sky-900/50 backdrop-blur-sm shadow-lg border border-sky-400/30 mb-6"
//             >
//               <motion.span 
//                 animate={{ 
//                   scale: [1, 1.3, 1],
//                   opacity: [1, 0.5, 1]
//                 }}
//                 transition={{ duration: 2, repeat: Infinity }}
//                 className="flex h-2.5 w-2.5 rounded-full bg-sky-400 mr-3"
//               />
//               <span className="text-sm font-semibold text-sky-300">
//                 Now Accepting New Projects
//               </span>
//             </motion.div>
//           </motion.div>

//           {/* Main Heading */}
//           <motion.h1
//             variants={fadeUp}
//             className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight text-white leading-tight"
//           >
//             Building the{" "}
//             <motion.span 
//               animate={{ 
//                 backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
//               }}
//               transition={{ duration: 5, repeat: Infinity }}
//               className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-purple-400 to-pink-400 bg-[length:200%_auto]"
//             >
//               <motion.span
//                 animate={{
//                   textShadow: [
//                     '0 0 20px rgba(56, 189, 248, 0.5)',
//                     '0 0 40px rgba(147, 51, 234, 0.5)',
//                     '0 0 20px rgba(56, 189, 248, 0.5)',
//                   ],
//                 }}
//                 transition={{ duration: 3, repeat: Infinity }}
//               >
//                 Future
//               </motion.span>
//             </motion.span>{" "}
//             of Digital.
//           </motion.h1>

//           {/* Description */}
//           <motion.p
//             variants={fadeUp}
//             className="text-base sm:text-lg md:text-xl text-sky-100/80 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
//           >
//             We transform ideas into powerful, scalable software solutions.
//             From full-stack web apps to enterprise cloud systems.
//           </motion.p>

//           {/* CTA Buttons */}
//           <motion.div
//             variants={fadeUp}
//             className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4"
//           >
//             <motion.button
//               whileHover={{ 
//                 scale: 1.05, 
//                 boxShadow: '0 0 40px rgba(56, 189, 248, 0.6)' 
//               }}
//               whileTap={{ scale: 0.95 }}
//               onClick={() => scrollToSection('contact')}
//               className="group relative inline-flex items-center justify-center px-8 py-4 rounded-2xl text-white bg-gradient-to-r from-sky-500 to-purple-600 shadow-[0_0_30px_rgba(56,189,248,0.5)] hover:shadow-[0_0_50px_rgba(56,189,248,0.7)] transition-all duration-300 font-bold text-lg overflow-hidden"
//             >
//               <motion.div
//                 className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600"
//                 initial={{ x: '100%' }}
//                 whileHover={{ x: 0 }}
//                 transition={{ duration: 0.3 }}
//               />
//               <span className="relative z-10 flex items-center">
//                 Get Started 
//                 <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
//               </span>
//             </motion.button>

//             <motion.button
//               whileHover={{ 
//                 scale: 1.05,
//                 borderColor: 'rgba(56, 189, 248, 1)',
//                 backgroundColor: 'rgba(56, 189, 248, 0.1)'
//               }}
//               whileTap={{ scale: 0.95 }}
//               onClick={() => scrollToSection('projects')}
//               className="inline-flex items-center justify-center px-8 py-4 rounded-2xl text-white border-2 border-sky-400/50 bg-sky-900/30 backdrop-blur-sm hover:bg-sky-800/40 transition-all duration-300 font-bold text-lg"
//             >
//               View Work
//             </motion.button>
//           </motion.div>

//           {/* Stats Section */}
//           {/* <motion.div
//             variants={fadeUp}
//             className="grid grid-cols-3 gap-4 sm:gap-8 pt-12 mt-12 border-t border-sky-400/30"
//           >
//             {[
//               { value: '200+', label: 'Projects', icon: Rocket },
//               { value: '98%', label: 'Success Rate', icon: Star },
//               { value: '50+', label: 'Happy Clients', icon: Sparkles },
//             ].map((stat, i) => (
//               <motion.div
//                 key={i}
//                 whileHover={{ y: -8, scale: 1.05 }}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 1.2 + i * 0.2 }}
//                 className="text-center group cursor-pointer"
//               >
//                 <div className="mb-2 flex justify-center">
//                   <motion.div
//                     animate={{ rotate: [0, 10, -10, 0] }}
//                     transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
//                   >
//                     <stat.icon className="w-6 h-6 text-sky-400 group-hover:text-purple-400 transition-colors" />
//                   </motion.div>
//                 </div>
//                 <motion.div
//                   className="text-2xl sm:text-3xl lg:text-4xl font-black bg-gradient-to-r from-sky-400 to-purple-400 bg-clip-text text-transparent mb-1"
//                 >
//                   {stat.value}
//                 </motion.div>
//                 <div className="text-xs sm:text-sm text-blue-200/70 font-medium">
//                   {stat.label}
//                 </div>
//               </motion.div>
//             ))}
//           </motion.div> */}
//         </div>

//         {/* RIGHT SIDE - TERMINAL */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
//           animate={{ opacity: 1, scale: 1, rotateY: 0 }}
//           transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
//           className="relative w-full max-w-2xl mx-auto"
//         >
//           <motion.div
//             whileHover={{ 
//               rotateY: -2, 
//               rotateX: 2,
//               scale: 1.02,
//             }}
//             transition={{ type: "spring", stiffness: 100 }}
//             className="relative rounded-3xl bg-gradient-to-br from-slate-900 to-sky-900 p-3 shadow-[0_20px_70px_rgba(0,0,0,0.8)] border border-sky-400/30"
//             style={{
//               transformStyle: 'preserve-3d',
//             }}
//           >
//             {/* Terminal Window */}
//             <div className="rounded-2xl overflow-hidden bg-slate-950 h-[350px] sm:h-[450px] w-full flex flex-col border border-sky-400/20 relative">
//               {/* Terminal Header */}
//               <motion.div 
//                 className="flex items-center gap-2 px-4 py-3 border-b border-sky-400/30 bg-gradient-to-r from-slate-900 to-sky-900/50"
//                 initial={{ opacity: 0, y: -20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.6 }}
//               >
//                 <motion.div 
//                   whileHover={{ scale: 1.3, rotate: 180 }}
//                   className="w-3 h-3 rounded-full bg-red-500 cursor-pointer shadow-lg shadow-red-500/50" 
//                 />
//                 <motion.div 
//                   whileHover={{ scale: 1.3, rotate: 180 }}
//                   className="w-3 h-3 rounded-full bg-yellow-500 cursor-pointer shadow-lg shadow-yellow-500/50" 
//                 />
//                 <motion.div 
//                   whileHover={{ scale: 1.3, rotate: 180 }}
//                   className="w-3 h-3 rounded-full bg-green-500 cursor-pointer shadow-lg shadow-green-500/50" 
//                 />
//                 <div className="flex-1 text-center text-xs sm:text-sm text-sky-300/70 font-mono font-semibold">
//                   programmerce@terminal:~
//                 </div>
//               </motion.div>

//               {/* Terminal Content */}
//               <motion.div
//                 className="p-4 sm:p-6 font-mono text-xs sm:text-sm overflow-auto flex-1"
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ delay: 0.8 }}
//               >
//                 {/* Command Line 1 */}
//                 <motion.div
//                   initial={{ width: 0 }}
//                   animate={{ width: "100%" }}
//                   transition={{ duration: 2, ease: "easeOut" }}
//                   className="overflow-hidden whitespace-nowrap text-green-400 flex items-center gap-2"
//                 >
//                   <span className="text-sky-400">→</span>
//                   <span>npm install programmerce-solutions</span>
//                 </motion.div>

//                 {/* Installing Message */}
//                 <motion.div 
//                   className="text-sky-300/70 mt-3 flex items-center gap-2"
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   transition={{ delay: 1.2 }}
//                 >
//                   <motion.span
//                     animate={{ rotate: 360 }}
//                     transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
//                   >
//                     ⚙
//                   </motion.span>
//                   Installing dependencies...
//                 </motion.div>

//                 {/* Progress Bar */}
//                 <motion.div 
//                   className="w-full bg-slate-800 rounded-full h-2 mt-3 overflow-hidden border border-sky-400/30"
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   transition={{ delay: 1.4 }}
//                 >
//                   <motion.div
//                     initial={{ width: 0 }}
//                     animate={{ width: "100%" }}
//                     transition={{ duration: 2, delay: 1.4 }}
//                     className="h-full bg-gradient-to-r from-sky-400 via-purple-500 to-pink-500 shadow-lg shadow-sky-400/50"
//                   />
//                 </motion.div>

//                 {/* Success Messages */}
//                 <motion.div
//                   className="text-green-400 mt-4 flex items-center gap-2"
//                   initial={{ opacity: 0, x: -20 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{ delay: 1.8 }}
//                 >
//                   <Sparkles size={14} className="animate-pulse" />
//                   <span>✓ Innovation added</span>
//                 </motion.div>
//                 <motion.div
//                   className="text-green-400 flex items-center gap-2 mt-2"
//                   initial={{ opacity: 0, x: -20 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{ delay: 2.1 }}
//                 >
//                   <Zap size={14} className="animate-pulse" />
//                   <span>✓ Scalability configured</span>
//                 </motion.div>
//                 <motion.div
//                   className="text-green-400 flex items-center gap-2 mt-2"
//                   initial={{ opacity: 0, x: -20 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{ delay: 2.4 }}
//                 >
//                   <Code2 size={14} className="animate-pulse" />
//                   <span>✓ Success guaranteed</span>
//                 </motion.div>

//                 {/* Start Command */}
//                 <motion.div
//                   className="text-cyan-400 mt-6 flex items-center gap-2"
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   transition={{ delay: 2.8 }}
//                 >
//                   <span className="text-sky-400">→</span>
//                   <span>npm start --mode=production</span>
//                 </motion.div>

//                 {/* Running Indicator */}
//                 <motion.div
//                   className="text-white mt-3 flex items-center gap-2"
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   transition={{ delay: 3 }}
//                 >
//                   <motion.span
//                     animate={{ opacity: [0, 1, 0] }}
//                     transition={{ repeat: Infinity, duration: 1.5 }}
//                     className="text-green-400"
//                   >
//                     ●
//                   </motion.span>
//                   <span className="text-blue-200">Server running on port 3000</span>
//                 </motion.div>

//                 {/* Cursor */}
//                 <motion.div
//                   className="text-white mt-2 inline-block"
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   transition={{ delay: 3.2 }}
//                 >
//                   <motion.span
//                     animate={{ opacity: [0, 1, 0] }}
//                     transition={{ repeat: Infinity, duration: 1 }}
//                     className="inline-block w-2 h-4 bg-sky-400 ml-1"
//                   />
//                 </motion.div>
//               </motion.div>
//             </div>
//           </motion.div>

//           {/* Floating Particles around Terminal */}
//           {[...Array(8)].map((_, i) => (
//             <motion.div
//               key={`particle-${i}`}
//               initial={{ opacity: 0 }}
//               animate={{
//                 opacity: [0, 0.6, 0],
//                 scale: [0, 1.5, 0],
//                 x: [0, (Math.random() - 0.5) * 150],
//                 y: [0, (Math.random() - 0.5) * 150],
//               }}
//               transition={{
//                 duration: 3,
//                 repeat: Infinity,
//                 delay: i * 0.4,
//               }}
//               className="absolute w-2 h-2 bg-sky-400 rounded-full"
//               style={{
//                 top: `${Math.random() * 100}%`,
//                 left: `${Math.random() * 100}%`,
//                 filter: 'blur(1px)',
//               }}
//             />
//           ))}
//         </motion.div>
//       </motion.div>
//     </section>
//   );
// };

// export default Hero;
