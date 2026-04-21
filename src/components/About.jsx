import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-background px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">
              A bit about <span className="text-primary">myself.</span>
            </h2>
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
              <p>
                I'm a <span className="text-white font-medium">Frontend Developer</span> with 2+ years of experience building responsive and high-performance web applications using <span className="text-white font-medium">React.js, Next.js, JavaScript, and TypeScript</span>.
              </p>
              <p>
                My expertise lies in developing reusable UI components, optimizing rendering performance, and integrating complex REST APIs. I'm passionate about creating seamless digital experiences that combine aesthetic beauty with technical excellence.
              </p>
              <p>
                I hold a <span className="text-white font-medium">B.Tech in Information Technology</span> from Jeppiaar Engineering College (GPA: 8.8), which provided me with a strong foundation in software engineering and web technologies.
              </p>
            </div>

            <div className="mt-12 flex gap-8">
              <div>
                <p className="text-3xl font-bold text-white">2+</p>
                <p className="text-sm text-gray-500 uppercase tracking-widest">Years Exp.</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">5+</p>
                <p className="text-sm text-gray-500 uppercase tracking-widest">Projects</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">10+</p>
                <p className="text-sm text-gray-500 uppercase tracking-widest">Technologies</p>
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
            <div className="relative bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
              <h3 className="text-2xl font-bold mb-6 text-white">My Philosophy</h3>
              <ul className="space-y-4">
                {[
                  { title: 'User Centric', desc: 'Putting the user at the heart of every decision.' },
                  { title: 'Clean Code', desc: 'Writing maintainable, scalable, and readable code.' },
                  { title: 'Always Learning', desc: 'Staying updated with the latest industry trends.' },
                  { title: 'Performance', desc: 'Ensuring lightning-fast load times and smooth interactions.' }
                ].map((item, i) => (
                  <li key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">{item.title}</h4>
                      <p className="text-sm text-gray-400">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

