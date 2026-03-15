
import { Github, Linkedin, Mail, Code2 } from 'lucide-react';
import { userData } from '../data';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-dark-card border-t border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center">
          
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <Code2 className="w-8 h-8 text-primary-600 dark:text-primary-400" />
            <span className="font-bold text-xl tracking-tight text-slate-800 dark:text-white">
              Chandan<span className="text-primary-600 dark:text-primary-400">.</span>
            </span>
          </div>

          <div className="flex items-center gap-6 mb-4 md:mb-0">
            <a href={userData.socials.github} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors">
              <span className="sr-only">GitHub</span>
              <Github className="w-6 h-6" />
            </a>
            <a href={userData.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors">
              <span className="sr-only">LinkedIn</span>
              <Linkedin className="w-6 h-6" />
            </a>
            <a href={`mailto:${userData.email}`} className="text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors">
              <span className="sr-only">Email</span>
              <Mail className="w-6 h-6" />
            </a>
          </div>

        </div>
        
        <div className="mt-8 border-t border-slate-200 dark:border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500 dark:text-slate-400">
          <p>© {currentYear} {userData.name}. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed & Built with React & Tailwind</p>
        </div>
      </div>
    </footer>
  );
};
