import React from 'react';
import { motion } from 'framer-motion';
import { Code, Server, Database, Smartphone, Globe, Cloud } from 'lucide-react';

const services = [
  {
    title: 'MERN Stack Development',
    description: 'Scalable web applications using MongoDB, Express, React, and Node.js.',
    icon: Code,
  },
  {
    title: 'Java & Spring Boot',
    description: 'Enterprise-grade backend systems requiring high performance and security.',
    icon: Server,
  },
  {
    title: 'Frontend Development',
    description: 'Responsive, pixel-perfect UIs with React, Tailwind, and modern animations.',
    icon: Globe,
  },
  {
    title: 'Backend APIs',
    description: 'Robust RESTful and GraphQL APIs designed for seamless integration.',
    icon: Database,
  },
  {
    title: 'Mobile App Development',
    description: 'Cross-platform mobile apps that deliver native-like experiences.',
    icon: Smartphone,
  },
  {
    title: 'Cloud Solutions',
    description: 'Deployment and orchestration on AWS, Azure, and Google Cloud.',
    icon: Cloud,
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-[var(--color-background)] relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-semibold text-[var(--color-primary)] tracking-wide uppercase">Our Services</h2>
          <p className="mt-2 text-3xl font-extrabold text-[var(--color-text-main)] sm:text-4xl">
            Comprehensive IT Solutions
          </p>
          <p className="mt-4 text-xl text-[var(--color-text-muted)]">
            From concept to deployment, we handle every aspect of your digital transformation journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-[var(--color-surface)]/80 backdrop-blur-sm rounded-xl p-8 shadow-lg hover:shadow-[0_0_20px_rgba(var(--color-primary-rgb),0.2)] transition-all duration-300 border border-[var(--color-border)] hover:border-[var(--color-primary)]"
            >
              <div className="h-12 w-12 rounded-lg bg-[var(--color-accent)] flex items-center justify-center mb-6">
                <service.icon className="h-6 w-6 text-[var(--color-primary)]" />
              </div>
              <h3 className="text-xl font-bold text-[var(--color-text-main)] mb-3">{service.title}</h3>
              <p className="text-[var(--color-text-muted)] leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
