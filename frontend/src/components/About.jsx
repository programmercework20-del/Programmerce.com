import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-[var(--color-surface)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12 lg:mb-0"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-[var(--color-border)]">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Team collaborating"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-primary)]/20 to-transparent mix-blend-overlay" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h2 className="text-base font-semibold text-[var(--color-primary)] tracking-wide uppercase">About Us</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-[var(--color-text-main)] sm:text-4xl">
              We engineer digital excellence.
            </p>
            <p className="mt-4 text-lg text-[var(--color-text-muted)]">
              Programmerce was founded with a single mission: to bridge the gap between complex technology and business success. We are a team of passionate developers, designers, and strategists dedicated to delivering top-tier IT solutions.
            </p>
            
            <div className="mt-8 space-y-4">
              {[
                'Certified Full-Stack Developers',
                'Agile Development Methodology',
                '24/7 Support & Maintenance',
                'Cloud-Native Solutions'
              ].map((item, index) => (
                <div key={index} className="flex items-center text-[var(--color-text-main)]">
                  <CheckCircle className="h-5 w-5 text-[var(--color-primary)] mr-3" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
