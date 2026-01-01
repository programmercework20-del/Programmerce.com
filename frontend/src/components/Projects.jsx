import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'E-Commerce Platform',
    category: 'MERN Stack',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'A full-featured online store with payment gateway integration and admin dashboard.',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
  },
  {
    title: 'FinTech Dashboard',
    category: 'Enterprise Java',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Real-time financial analytics dashboard for banking sector clients.',
    tags: ['Spring Boot', 'Next.js', 'PostgreSQL', 'Redis'],
  },
  {
    title: 'Healthcare App',
    category: 'Mobile Development',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Patient management application with appointment scheduling and telemedicine.',
    tags: ['React Native', 'Firebase', 'Express'],
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-[var(--color-background)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-base font-semibold text-[var(--color-primary)] tracking-wide uppercase">Portfolio</h2>
            <p className="mt-2 text-3xl font-extrabold text-[var(--color-text-main)] sm:text-4xl">Featured Projects</p>
          </div>
          <button className="hidden md:inline-flex items-center px-6 py-3 border border-[var(--color-primary)] text-[var(--color-primary)] font-medium rounded-lg hover:bg-[var(--color-accent)] transition-colors mt-4 md:mt-0">
            View All Work
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-[var(--color-surface)] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-[var(--color-border)] hover:border-[var(--color-primary)]"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <button className="p-2 bg-white rounded-full hover:bg-accent transition-colors">
                    <ExternalLink className="h-5 w-5 text-primary" />
                  </button>
                   <button className="p-2 bg-white rounded-full hover:bg-accent transition-colors">
                    <Github className="h-5 w-5 text-primary" />
                  </button>
                </div>
              </div>
              <div className="p-6">
                <div className="text-sm font-medium text-[var(--color-primary)] mb-2">{project.category}</div>
                <h3 className="text-xl font-bold text-[var(--color-text-main)] mb-2">{project.title}</h3>
                <p className="text-[var(--color-text-muted)] mb-4 text-sm line-clamp-2">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-[var(--color-background)] text-[var(--color-text-muted)] text-xs font-medium rounded-full border border-[var(--color-border)]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-10 text-center md:hidden">
           <button className="inline-flex items-center px-6 py-3 border border-[var(--color-primary)] text-[var(--color-primary)] font-medium rounded-lg hover:bg-[var(--color-accent)] transition-colors">
            View All Work
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
