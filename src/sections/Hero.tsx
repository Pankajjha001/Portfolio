import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowRight } from 'lucide-react';
import { Link } from 'react-scroll';
import { userData } from '../data';
import profileImg from '../assets/profile.png';

export const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl -z-10 mix-blend-multiply dark:mix-blend-screen animate-pulse duration-3000" />
      <div className="absolute bottom-1/4 right-1/4 w-[28rem] h-[28rem] bg-pink-500/20 rounded-full blur-3xl -z-10 mix-blend-multiply dark:mix-blend-screen animate-pulse delay-1000 duration-3000" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 text-center lg:text-left"
          >
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-primary-600 dark:text-primary-400 font-semibold tracking-wide uppercase text-sm mb-4"
            >
              Hello, World! I'm
            </motion.h2>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-5xl md:text-7xl font-bold mb-4"
            >
              {userData.name}
            </motion.h1>

            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-2xl md:text-3xl font-medium text-slate-600 dark:text-slate-300 mb-6 text-gradient"
            >
              {userData.title}
            </motion.h3>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 mb-8"
            >
              Building modern, responsive, and robust web applications with a passion for clean UI and scalable backend solutions.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mb-10"
            >
              <Link 
                to="projects" 
                smooth={true} 
                offset={-70}
                className="cursor-pointer group flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-full font-medium transition-all shadow-lg hover:shadow-primary-500/25 w-full sm:w-auto"
              >
                View Projects
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="contact" 
                smooth={true} 
                offset={-70}
                className="cursor-pointer flex items-center justify-center gap-2 glass text-slate-700 dark:text-white px-8 py-3 rounded-full font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-all w-full sm:w-auto"
              >
                Contact Me
              </Link>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="flex items-center gap-6 justify-center lg:justify-start"
            >
              <a href={userData.socials.github} target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-primary-600 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all hover:scale-110">
                <Github className="w-6 h-6" />
              </a>
              <a href={userData.socials.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-primary-600 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all hover:scale-110">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href={`mailto:${userData.email}`} className="p-3 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-primary-600 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all hover:scale-110">
                <Mail className="w-6 h-6" />
              </a>
            </motion.div>

          </motion.div>

          {/* Image Content – Original Design */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 max-w-md lg:max-w-xl w-full"
          >
            <div className="relative">
              {/* Decorative shapes behind image */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-600 to-purple-400 rounded-[2.5rem] rotate-6 opacity-20 dark:opacity-30 scale-105"></div>
              <div className="absolute inset-0 border-2 border-primary-500/30 rounded-[2.5rem] -rotate-3 scale-105"></div>
              
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 rounded-[2rem] p-1 bg-gradient-to-tr from-primary-600 to-purple-400"
              >
                <div className="glass-card p-4 rounded-[1.75rem] bg-white dark:bg-dark-card overflow-hidden">
                  <div className="aspect-square sm:aspect-[4/5] rounded-[1.5rem] overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <img 
                      src={userData.profileImage || profileImg} 
                      alt={userData.name} 
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700" 
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
