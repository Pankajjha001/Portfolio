
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen, ExternalLink, Trophy } from 'lucide-react';
import { userData } from '../data';
import { useState } from 'react';

export const Experience = () => {
  const [selectedCert, setSelectedCert] = useState<number | null>(null);

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-white dark:bg-dark-bg transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-primary-600 dark:text-primary-400 font-semibold tracking-wide uppercase text-sm mb-2"
          >
            My Journey
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            Education & <span className="text-gradient">Experience</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="w-24 h-1 bg-primary-500 mx-auto rounded-full"
          />
        </div>

        <div className="relative space-y-12 pb-12">
          {/* Timeline Center Line */}
          <div className="absolute left-[7px] md:left-1/2 top-0 bottom-0 w-0.5 md:-translate-x-px bg-slate-200 dark:bg-slate-800"></div>
          
          {/* Education Items */}
          {userData.education.map((edu, idx) => (
            <motion.div 
              key={`edu-${idx}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="relative flex flex-col md:flex-row items-start md:items-center w-full"
            >
              {/* Dot */}
              <div className="absolute left-[7px] md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary-500 ring-4 ring-white dark:ring-dark-bg z-10 mt-6 md:mt-0"></div>
              
              <div className={`ml-8 md:ml-0 md:w-[calc(50%-2rem)] w-[calc(100%-2rem)] ${idx % 2 === 0 ? 'md:mr-auto md:text-right' : 'md:ml-auto'}`}>
                <div className="glass-card p-6 bg-slate-50 dark:bg-dark-card hover:shadow-lg transition-shadow">
                  <div className={`flex items-center gap-3 mb-2 text-primary-600 dark:text-primary-400 ${idx % 2 === 0 ? 'md:justify-end' : ''}`}>
                    <GraduationCap className="w-5 h-5 shrink-0" />
                    <span className="font-semibold text-sm">{edu.duration}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-1">{edu.degree}</h3>
                  <h4 className="text-slate-600 dark:text-slate-300 font-medium text-sm mb-3">{edu.institution}</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">
                    {edu.details}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Training */}
          {userData.training.map((train, idx) => (
            <motion.div 
              key={`train-${idx}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="relative flex flex-col md:flex-row items-start md:items-center w-full"
            >
              <div className="absolute left-[7px] md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-purple-500 ring-4 ring-white dark:ring-dark-bg z-10 mt-6 md:mt-0"></div>
              
              <div className="ml-8 md:ml-0 md:w-[calc(50%-2rem)] w-[calc(100%-2rem)] md:ml-auto">
                <div className="glass-card p-6 bg-slate-50 dark:bg-dark-card hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-3 mb-2 text-purple-600 dark:text-purple-400">
                    <BookOpen className="w-5 h-5 shrink-0" />
                    <span className="font-semibold text-sm">{train.duration}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-1">{train.course}</h3>
                  <h4 className="text-slate-600 dark:text-slate-300 font-medium text-sm mb-3">{train.institution}</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">
                    {train.details}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Achievements */}
          {userData.achievements?.map((ach, idx) => (
            <motion.div 
              key={`ach-${idx}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="relative flex flex-col md:flex-row items-start md:items-center w-full"
            >
              <div className="absolute left-[7px] md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-yellow-500 ring-4 ring-white dark:ring-dark-bg z-10 mt-6 md:mt-0"></div>
              
              <div className={`ml-8 md:ml-0 md:w-[calc(50%-2rem)] w-[calc(100%-2rem)] ${idx % 2 === 0 ? 'md:mr-auto md:text-right' : 'md:ml-auto'}`}>
                <div className="glass-card p-6 bg-slate-50 dark:bg-dark-card hover:shadow-lg transition-shadow">
                  <div className={`flex items-center gap-3 mb-2 text-yellow-600 dark:text-yellow-400 ${idx % 2 === 0 ? 'md:justify-end' : ''}`}>
                    <Trophy className="w-5 h-5 shrink-0" />
                    <span className="font-semibold text-sm">{ach.title}</span>
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">
                    {ach.details}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Certificates Section with Images ── */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="flex items-center justify-center gap-3 mb-4"
            >
              <Award className="w-6 h-6 text-pink-500" />
              <h3 className="text-2xl md:text-3xl font-bold">
                <span className="text-gradient">Certifications</span>
              </h3>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1 }}
              className="w-16 h-1 bg-pink-500 mx-auto rounded-full"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {userData.certificates.map((cert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="group"
              >
                <div className="glass-card overflow-hidden bg-white dark:bg-dark-card hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                  {/* Certificate Image */}
                  {cert.image && (
                    <div
                      className="relative overflow-hidden cursor-pointer"
                      onClick={() => setSelectedCert(selectedCert === idx ? null : idx)}
                    >
                      <div className="aspect-[16/11] overflow-hidden bg-slate-100 dark:bg-slate-800">
                        <img
                          src={cert.image}
                          alt={cert.name}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                        <span className="text-white text-sm font-medium">Click to expand</span>
                      </div>
                    </div>
                  )}

                  {/* Certificate Info */}
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <h4 className="text-base font-bold text-slate-800 dark:text-white mb-1 leading-tight">
                          {cert.name}
                        </h4>
                        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                          <span className="font-medium text-primary-600 dark:text-primary-400">{cert.issuer}</span>
                          <span>•</span>
                          <span>{cert.date}</span>
                        </div>
                      </div>
                      {cert.file && (
                        <a
                          href={cert.file}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 p-2 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 hover:bg-primary-100 dark:hover:bg-primary-900/50 transition-colors"
                          title="View Certificate PDF"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Lightbox Modal ── */}
        {selectedCert !== null && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative max-w-4xl w-full max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute -top-12 right-0 text-white hover:text-primary-400 transition-colors text-sm font-medium"
              >
                ✕ Close
              </button>
              <img
                src={userData.certificates[selectedCert].image}
                alt={userData.certificates[selectedCert].name}
                className="w-full h-auto rounded-xl shadow-2xl"
              />
              <div className="mt-4 text-center">
                <h4 className="text-white font-bold text-lg">{userData.certificates[selectedCert].name}</h4>
                <p className="text-slate-300 text-sm">{userData.certificates[selectedCert].issuer} • {userData.certificates[selectedCert].date}</p>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
};
