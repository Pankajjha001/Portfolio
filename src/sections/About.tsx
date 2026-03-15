
import { motion } from 'framer-motion';
import { Code, Server, Layout } from 'lucide-react';
import { userData } from '../data';

export const About = () => {
  const cards = [
    {
      icon: <Layout className="w-8 h-8 text-primary-500" />,
      title: "Frontend Development",
      description: "Building responsive, accessible, and highly interactive user interfaces using modern tools like React and Tailwind."
    },
    {
      icon: <Server className="w-8 h-8 text-purple-500" />,
      title: "Backend Engineering",
      description: "Designing scalable APIs and database architectures with PHP, Laravel, and MySQL for robust server-side solutions."
    },
    {
      icon: <Code className="w-8 h-8 text-pink-500" />,
      title: "Problem Solving",
      description: "Applying strong foundational knowledge in Data Structures and Algorithms to optimize code and application performance."
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-50 dark:bg-[#121826]/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-primary-600 dark:text-primary-400 font-semibold tracking-wide uppercase text-sm mb-2"
          >
            Get to know me
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            About <span className="text-gradient">Me</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="w-24 h-1 bg-primary-500 mx-auto rounded-full mb-8"
          />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.3 }}
            className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed"
          >
            {userData.about}
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="glass-card p-8 group hover:-translate-y-2 transition-transform duration-300 bg-white/60 dark:bg-dark-card/60"
            >
              <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-800 dark:text-white">{card.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
