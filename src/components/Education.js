import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar } from 'lucide-react';

const Education = () => {
  const educationData = [
    {
      degree: "Bachelor of Technology in Computer Science and Engineering",
      institute: "Vignan's Institute of Information Technology",
      duration: "July 2024 - Present",
      cgpa: "8.84"
    },
    {
      degree: "Diploma in Computer Engineering",
      institute: "Government Polytechnic Srikakulam",
      duration: "October 2021 - June 2024",
      cgpa: "9.4"
    },
    {
      degree: "SSC Secondary Education",
      institute: "Surya Mahathi Public School",
      duration: "June 2021",
      cgpa: "10"
    }
  ];

  return (
    <section id="education" className="py-16 sm:py-20 lg:py-24 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute top-20 right-20 w-32 h-32 bg-gradient-to-r from-primary/10 to-purple-500/10 rounded-full blur-xl"
          animate={{ x: [0, -20, 0], y: [0, 20, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="container">
        {/* Section header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-primary mb-2">
            EDUCATION
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
            My Academic Background
          </h2>
          <div className="w-12 h-1 mx-auto mt-3 rounded-full bg-gradient-to-r from-primary to-purple-500" />
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          {/* Thin vertical timeline line */}
          <div className="absolute left-3.5 sm:left-4 -translate-x-1/2 top-2 bottom-2 w-[1.5px]">
            <motion.div
              className="w-full h-full bg-gradient-to-b from-primary/70 via-purple-500/50 to-pink-500/20 origin-top"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            />
          </div>

          <div className="space-y-5">
            {educationData.map((edu, index) => (
              <motion.div
                key={index}
                className="relative pl-10 sm:pl-12"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                {/* Small circular timeline marker */}
                <div className="absolute left-3.5 sm:left-4 -translate-x-1/2 top-5 w-7 h-7 sm:w-8 sm:h-8 z-10">
                  <motion.div
                    className="w-full h-full rounded-full bg-background border border-primary/50 flex items-center justify-center shadow-md"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 + 0.15 }}
                  >
                    <GraduationCap className="w-3.5 h-3.5 text-primary" />
                  </motion.div>
                </div>

                {/* Compact card (non-expanding, descending chronological order) */}
                <div className="rounded-xl border border-border/60 hover:border-primary/35 bg-card/70 backdrop-blur-sm p-4 sm:p-5 shadow-lg transition-all duration-300 overflow-hidden">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <h3 className="text-base sm:text-lg font-semibold text-foreground leading-snug break-words">
                        {edu.degree}
                      </h3>
                      <p className="text-sm font-medium text-primary mt-1 break-words">
                        {edu.institute}
                      </p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-2">
                        <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>{edu.duration}</span>
                      </p>
                    </div>

                    <span className="self-start flex-shrink-0 px-3 py-1 rounded-lg bg-muted/40 border border-border/50 text-xs font-medium text-foreground whitespace-nowrap">
                      CGPA: {edu.cgpa}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
