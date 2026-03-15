import { motion } from 'framer-motion';
import { Download, Eye, FileText } from 'lucide-react';
import { userData } from '../data';

export const Resume = () => {
  const image = userData.resume?.image;

  return (
    <section id="resume" className="py-24 relative overflow-hidden bg-slate-50 dark:bg-[#121826]/30 transition-colors duration-300">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-primary-500/10 rounded-full blur-3xl -z-0" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-primary-600 dark:text-primary-400 font-semibold tracking-wide uppercase text-sm mb-2"
          >
            My CV
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            Resume / <span className="text-gradient">CV</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="w-24 h-1 bg-primary-500 mx-auto rounded-full"
          />
        </div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.25 }}
          className="text-center text-slate-600 dark:text-slate-400 mb-10 max-w-lg mx-auto"
        >
          Interested in my background? View my resume online or download a copy for your reference.
        </motion.p>

        {/* Card with icon and buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="max-w-md mx-auto"
        >
          <div className="glass-card p-8 bg-white/80 dark:bg-dark-card/80 text-center">
            {/* File icon */}
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-tr from-primary-600 to-purple-500 flex items-center justify-center shadow-lg shadow-primary-500/20">
              <FileText className="w-8 h-8 text-white" />
            </div>

            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">
              Chandan Kumar
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-8">
              Full Stack Web Developer • Resume / CV
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {image && (
                <a
                  href={image}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-center gap-3 px-8 py-3.5 rounded-full glass text-slate-700 dark:text-white font-medium hover:shadow-lg hover:bg-slate-50/80 dark:hover:bg-slate-800/80 transition-all w-full sm:w-auto"
                >
                  <Eye className="w-5 h-5 text-primary-600 dark:text-primary-400 group-hover:scale-110 transition-transform" />
                  View CV
                </a>
              )}

              {image && (
                <a
                  href={image}
                  download="Chandan_Kumar_CV.png"
                  className="group flex items-center justify-center gap-3 px-8 py-3.5 rounded-full bg-gradient-to-r from-primary-600 to-purple-500 text-white font-medium hover:shadow-lg hover:shadow-primary-500/25 transition-all w-full sm:w-auto"
                >
                  <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
                  Download CV
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
