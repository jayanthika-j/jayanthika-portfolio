import React from 'react';
import { motion } from 'framer-motion';

const CTA = () => {
  return (
    <section className="py-24 bg-background px-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto p-12 md:p-24 rounded-[3.5rem] bg-gradient-to-br from-primary via-primary/80 to-secondary relative overflow-hidden text-center"
      >
        {/* Background Patterns */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-64 h-64 border-[40px] border-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 border-[60px] border-white rounded-full translate-x-1/3 translate-y-1/3"></div>
        </div>

        <div className="relative z-10">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter">
            Have a project idea? <br />
            Let's make it happen.
          </h2>
          <p className="text-white/80 text-xl max-w-2xl mx-auto mb-12">
            Currently accepting new projects and full-time opportunities. Reach out and let's build something extraordinary together.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a 
              href="#contact"
              className="px-10 py-5 bg-white text-primary font-bold rounded-full hover:scale-105 transition-transform shadow-xl"
            >
              Get in Touch
            </a>
            <a 
              href="/jayanthika_resume.pdf"
              download
              className="px-10 py-5 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white/10 transition-all"
            >
              Download CV
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default CTA;
