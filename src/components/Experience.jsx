import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: "Frontend Developer",
      company: "GEM3S TECHNOLOGY",
      duration: "May 2025 – Dec 2025",
      description: "Developed Instapract V3, a multi-tenant healthcare SaaS platform. Implemented FHIR-driven dynamic theming and integrated Zoom Video SDK for teleconsultation.",
      type: "work"
    },
    {
      role: "Frontend Engineer",
      company: "PAPERFLITE",
      duration: "May 2023 – Aug 2024",
      description: "Led end-to-end integration of Mixpanel Analytics. Owned the Admin Management Portal development and structured event metadata for user behavior insights.",
      type: "work"
    },
    {
      role: "B.Tech Information Tech",
      company: "JEPPIAAR ENGINEERING COLLEGE",
      duration: "Aug 2019 – Jun 2023",
      description: "Graduated with a GPA of 8.8. Focused on software engineering and web application development.",
      type: "edu"
    }
  ];

  return (
    <section id="experience" className="py-24 bg-background px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Journey & <span className="text-primary">Background.</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A timeline of my professional experience and academic foundation.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Work Experience */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <Briefcase className="text-primary" />
              Work Experience
            </h3>
            {experiences.filter(exp => exp.type === 'work').map((exp, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-8 border-l border-white/10 pb-8 last:pb-0"
              >
                <div className="absolute left-[-5px] top-2 w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                <div className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/[0.08] transition-all group">
                  <div className="flex flex-wrap justify-between items-start gap-2 mb-4">
                    <div>
                      <h4 className="text-xl font-bold text-white">{exp.role}</h4>
                      <p className="text-primary font-medium">{exp.company}</p>
                    </div>
                    <span className="flex items-center gap-2 text-xs text-gray-500 bg-white/5 px-3 py-1 rounded-full uppercase tracking-widest">
                      <Calendar size={12} />
                      {exp.duration}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Education */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <GraduationCap className="text-secondary" />
              Education
            </h3>
            {experiences.filter(exp => exp.type === 'edu').map((exp, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-8 border-l border-white/10 pb-8 last:pb-0"
              >
                <div className="absolute left-[-5px] top-2 w-2.5 h-2.5 rounded-full bg-secondary shadow-[0_0_10px_rgba(139,92,246,0.5)]"></div>
                <div className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/[0.08] transition-all group">
                  <div className="flex flex-wrap justify-between items-start gap-2 mb-4">
                    <div>
                      <h4 className="text-xl font-bold text-white">{exp.role}</h4>
                      <p className="text-secondary font-medium">{exp.company}</p>
                    </div>
                    <span className="flex items-center gap-2 text-xs text-gray-500 bg-white/5 px-3 py-1 rounded-full uppercase tracking-widest">
                      <Calendar size={12} />
                      {exp.duration}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
