import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { Twitter, Linkedin, Github } from "lucide-react";
import emailjs from "emailjs-com";



const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const socials = [
    { name: "Twitter", icon: Twitter, link: "#" },
    { name: "LinkedIn", icon: Linkedin, link: "#" },
    { name: "GitHub", icon: Github, link: "#" },
  ];

  const handleSubmit = async (e) => {
  e.preventDefault();
  setStatus("sending");

  emailjs
    .send(
      "service_biv51aw",
      "template_tnauasx",
      {
        name: formData.name,
        email: formData.email,
        message: formData.message,
      },
      "gtC1fEhCyZal1Uedd"
    )
    .then(
      () => {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      },
      () => {
        setStatus("error");
      }
    );
};

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setStatus('sending');

  //   try {
  //     // Example API call to our Node.js backend
  //     const response = await fetch('http://localhost:5000/api/contact', {
  //       method: 'POST',
  //       headers: {
  //         'Content-Type': 'application/json',
  //       },
  //       body: JSON.stringify(formData),
  //     });

  //     if (response.ok) {
  //       setStatus('success');
  //       setFormData({ name: '', email: '', message: '' });
  //     } else {
  //       setStatus('error');
  //     }
  //   } catch (error) {
  //     console.error('Error submitting form:', error);
  //     setStatus('error');
  //   }
  // };

  return (
    <section id="contact" className="py-20 bg-[var(--color-background)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base font-semibold text-[var(--color-primary)] tracking-wide uppercase">Get in Touch</h2>
          <p className="mt-2 text-3xl font-extrabold text-[var(--color-text-main)] sm:text-4xl">Let's Discuss Your Project</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-[var(--color-surface)] rounded-2xl p-8 md:p-12 text-[var(--color-text-main)] flex flex-col justify-between border border-[var(--color-border)]"
          >
            <div>
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <p className="text-[var(--color-text-muted)] mb-8 max-w-md">
                Ready to start your digital journey? Call us or send a message, and our team will get back to you within 24 hours.
              </p>

              <div className="space-y-6">
                {/* <div className="flex items-start">
                  <Phone className="h-6 w-6 text-[var(--color-primary)] mt-1" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-[var(--color-text-muted)]">Phone</p>
                    <p className="text-lg">+1 (555) 123-4567</p>
                  </div>
                </div> */}
                <div className="flex items-start">
                  <Mail className="h-6 w-6 text-[var(--color-primary)] mt-1" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-[var(--color-text-muted)]">Email</p>
                    <p className="text-lg">contact@programmerce.com</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin className="h-6 w-6 text-[var(--color-primary)] mt-1" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-[var(--color-text-muted)]">Office</p>
                    <p className="text-lg">Nagpur, Maharashtra, India</p>
                  </div>
                </div>
              </div>
            </div>
{/* Password:- Shoeb@5560 */}
            {/* social media icons */}
            <div className="mt-12 flex space-x-4">
              {socials.map(({ name, icon: Icon, link }) => (
                <a
                  key={name}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative group w-10 h-10 rounded-full bg-[var(--color-background)]
                 border border-[var(--color-border)]
                 flex items-center justify-center
                 transition-all duration-300
                 hover:bg-[var(--color-primary)]
                 hover:border-[var(--color-primary)]
                 hover:scale-110 hover:shadow-[0_0_20px_rgba(99,102,241,0.6)]"
                >
                  <Icon className="w-5 h-5 text-[var(--color-text-muted)]
                      group-hover:text-white transition-all duration-300" />

                  {/* Tooltip */}
                  <span
                    className="absolute -bottom-10 px-2 py-1 text-[10px] font-bold rounded-lg
                   bg-black/90 text-white opacity-0 translate-y-2
                   group-hover:opacity-100 group-hover:translate-y-0
                   transition-all duration-300 whitespace-nowrap pointer-events-none">
                    {name}
                  </span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-[var(--color-surface)]/80 backdrop-blur-sm p-6 md:p-8 rounded-2xl shadow-lg border border-[var(--color-border)]"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-[var(--color-text-main)]">Full Name</label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="mt-1 block w-full px-4 py-3 rounded-lg bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text-main)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 outline-none transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[var(--color-text-main)]">Email Address</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="mt-1 block w-full px-4 py-3 rounded-lg bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text-main)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 outline-none transition-all"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-[var(--color-text-main)]">Message</label>
                <textarea
                  name="message"
                  id="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="mt-1 block w-full px-4 py-3 rounded-lg bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text-main)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 outline-none transition-all"
                  placeholder="Tell us about your project..."
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full inline-flex items-center justify-center px-6 py-4 border border-transparent text-base font-medium rounded-xl text-[var(--color-background)] bg-[var(--color-primary)] hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--color-primary)] shadow-[0_0_20px_rgba(var(--color-primary-rgb),0.3)] hover:shadow-[0_0_25px_rgba(var(--color-primary-rgb),0.5)] transition-all disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? (
                  'Sending...'
                ) : status === 'success' ? (
                  'Message Sent!'
                ) : (
                  <>Send Message <Send className="ml-2 h-5 w-5" /></>
                )}
              </button>
              {status === 'error' && <p className="text-red-500 text-sm mt-2">Something went wrong. Please try again.</p>}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
