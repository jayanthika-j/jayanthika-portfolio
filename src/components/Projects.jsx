import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Instapract V3",
      description: "A multi-tenant healthcare SaaS platform with FHIR-driven dynamic theming and Zoom Video SDK integration for secure teleconsultations.",
      tech: ["React", "Next.js", "Zoom SDK", "FHIR"],
      github: "https://github.com/jayanthika-j",
      live: "https://example.com",
      image: "https://images.unsplash.com/photo-1504813184591-01592fd03cfd?auto=format&fit=crop&q=80&w=1200"
    },
    {
      title: "VCDoc Healthcare",
      description: "A role-based healthcare platform with Admin, Pharmacy, and Lab portals. Features real-time consultations using Socket.IO.",
      tech: ["React", "Next.js", "Socket.IO", "Azure Blob"],
      github: "https://github.com/jayanthika-j",
      live: "https://example.com",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1200"
    },
    {
      title: "Mixpanel Analytics Integration",
      description: "Led end-to-end integration of Mixpanel tracking for 150+ user events across a complex content management ecosystem.",
      tech: ["React", "Mixpanel API", "JavaScript", "TypeScript"],
      github: "https://github.com/jayanthika-j",
      live: "https://example.com",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="projects" className="py-24 bg-background px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Featured <span className="text-secondary">Projects.</span>
            </h2>
            <p className="text-gray-400 max-w-xl">
              A collection of hand-picked projects that demonstrate my technical skills and design sensibilities.
            </p>
          </div>
          <a href="https://github.com" className="text-primary font-bold hover:underline underline-offset-8 transition-all">
            View all on GitHub &rarr;
          </a>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="group relative flex flex-col bg-white/5 border border-white/10 rounded-[2rem] overflow-hidden hover:border-white/20 transition-all duration-500 hover:-translate-y-2 shadow-2xl"
            >
              {/* Project Image Container */}
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60 z-10"></div>
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Project Details */}
              <div className="p-8 flex-grow flex flex-col">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.slice(0, 2).map((tag, i) => (
                      <span key={i} className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <a href={project.github} className="text-gray-400 hover:text-white transition-colors">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.041-1.416-4.041-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                    </a>
                    <a href={project.live} className="text-gray-400 hover:text-white transition-colors">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-secondary transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-8 leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                  <span className="text-xs font-medium text-gray-500">
                    {project.tech.length} Technologies
                  </span>
                  <div className="flex -space-x-2">
                    {project.tech.map((_, i) => (
                      <div key={i} className="w-6 h-6 rounded-full bg-white/10 border border-background"></div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
