import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Palette, Globe, Cpu, Smartphone, Layout, Database, Zap } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages & Core',
      icon: <Code2 className="w-6 h-6 text-blue-500" />,
      skills: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'JSON'],
      description: 'Solid foundation in modern web languages and core standards.'
    },
    {
      title: 'Frameworks & UI',
      icon: <Layout className="w-6 h-6 text-purple-500" />,
      skills: ['React.js', 'Next.js', 'Redux Toolkit', 'Tailwind CSS', 'Bootstrap', 'Semantic UI'],
      description: 'Building complex, scalable interfaces with industry-leading frameworks.'
    },
    {
      title: 'Real-time & SDKs',
      icon: <Zap className="w-6 h-6 text-green-500" />,
      skills: ['Socket.IO', 'Zoom SDK', 'Vidyo.io', 'REST APIs', 'React Hooks', 'Context API'],
      description: 'Implementing real-time communication and complex application logic.'
    },
    {
      title: 'Tools & Workflow',
      icon: <Globe className="w-6 h-6 text-yellow-500" />,
      skills: ['Git', 'GitHub', 'Jira', 'Monday.com', 'Postman', 'Swagger', 'VS Code'],
      description: 'Streamlined development and project management toolset.'
    }
  ];

  return (
    <section id="skills" className="py-24 bg-background px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Technical <span className="text-primary">Toolkit.</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A comprehensive list of technologies and tools I use to bring ideas to life.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group p-8 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/[0.08] transition-all duration-300"
            >
              <div className="mb-6 p-3 bg-white/5 rounded-2xl w-fit group-hover:scale-110 transition-transform duration-300">
                {category.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{category.title}</h3>
              <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                {category.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span 
                    key={i}
                    className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-primary/10 text-primary border border-primary/20 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
