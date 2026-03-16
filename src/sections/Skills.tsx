
import { motion } from 'framer-motion';
import { userData } from '../data';

export const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const categories = [
    { title: "Languages", skills: userData.skills.languages, color: "from-orange-400 to-red-500" },
    { title: "Frameworks", skills: userData.skills.frameworks, color: "from-blue-400 to-indigo-500" },
    { title: "Tools & Platforms", skills: userData.skills.tools, color: "from-purple-400 to-pink-500" },
    { title: "Soft Skills", skills: userData.skills.softSkills, color: "from-green-400 to-emerald-500" }
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-white dark:bg-dark-bg transition-colors duration-300">
      {/* Decorative blurry spots */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl -z-10 mix-blend-multiply dark:mix-blend-screen" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -z-10 mix-blend-multiply dark:mix-blend-screen" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-primary-600 dark:text-primary-400 font-semibold tracking-wide uppercase text-sm mb-2"
          >
            What I do best
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            Technical <span className="text-gradient">Skills</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="w-24 h-1 bg-primary-500 mx-auto rounded-full"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {categories.map((category, idx) => (
            <motion.div 
              key={idx}
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="glass-card p-6 md:p-8 bg-slate-50/80 dark:bg-dark-card/80 border border-slate-200 dark:border-slate-800"
            >
              <h3 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white flex items-center gap-3">
                <span className={`w-3 h-8 rounded-full bg-gradient-to-b ${category.color}`}></span>
                {category.title}
              </h3>
              
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, index) => (
                  <motion.div 
                    key={index}
                    variants={itemVariants}
                    className="px-4 py-2 bg-white dark:bg-slate-800 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 shadow-sm border border-slate-100 dark:border-slate-700 hover:-translate-y-1 hover:shadow-md transition-all cursor-default"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
