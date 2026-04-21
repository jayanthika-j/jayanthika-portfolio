import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, Smartphone, Code, Cpu, Smartphone as Mobile, Globe } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: "Responsive Web Design",
      icon: <Monitor className="w-8 h-8 text-blue-500" />,
      description: "Creating fluid, pixel-perfect interfaces that look stunning on everything from ultra-wide monitors to mobile phones."
    },
    {
      title: "React & Next.js Dev",
      icon: <Code className="w-8 h-8 text-purple-500" />,
      description: "Building high-performance, SEO-friendly single page applications using the latest React 19 and Next.js features."
    },
    {
      title: "API Integration",
      icon: <Cpu className="w-8 h-8 text-green-500" />,
      description: "Connecting frontend interfaces with complex REST APIs and real-time data streams using Axios and Socket.IO."
    },
    {
      title: "UI/UX Optimization",
      icon: <Globe className="w-8 h-8 text-yellow-500" />,
      description: "Improving core web vitals, accessibility (a11y), and overall user experience through performance tuning."
    }
  ];

  return (
    <section id="services" className="py-24 bg-background px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            How I can <span className="text-primary">Help You.</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Specialized services tailored to building modern, scalable, and user-centric web applications.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] hover:bg-white/[0.08] transition-all group"
            >
              <div className="mb-6 p-4 bg-white/5 rounded-2xl w-fit group-hover:scale-110 group-hover:bg-primary/10 transition-all">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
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
