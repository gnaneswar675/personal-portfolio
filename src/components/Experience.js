import React, { useState } from 'react';
import { experience } from '../data/experience';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Calendar, ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';

const Experience = () => {
  const [expandedIndices, setExpandedIndices] = useState({});

  const toggleItem = (index) => {
    setExpandedIndices((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <section id="experience" className="py-16 sm:py-20 lg:py-24 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute top-10 right-10 w-40 h-40 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-xl"
          animate={{
            x: [0, -20, 0],
            y: [0, 20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-10 left-10 w-32 h-32 bg-gradient-to-r from-pink-500/5 to-orange-500/5 rounded-full blur-lg"
          animate={{
            x: [0, 30, 0],
            y: [0, -30, 0],
            scale: [1, 0.9, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 3,
          }}
        />
      </div>

      <div className="container">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-primary mb-2">
            EXPERIENCE
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
            My Work &amp; Internships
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
            {experience.map((exp, index) => {
              const isExpanded = Boolean(expandedIndices[index]);
              const detailsId = `experience-details-${index}`;

              return (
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
                      className={cn(
                        'w-full h-full rounded-full bg-background border flex items-center justify-center shadow-md transition-colors duration-300',
                        isExpanded
                          ? 'border-primary shadow-[0_0_12px_hsl(var(--primary)/0.35)]'
                          : 'border-primary/50'
                      )}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.1 + 0.15 }}
                    >
                      <Briefcase className="w-3.5 h-3.5 text-primary" />
                    </motion.div>
                  </div>

                  {/* Compact expandable card */}
                  <div
                    className={cn(
                      'group rounded-xl border bg-card/70 backdrop-blur-sm shadow-lg transition-all duration-300 overflow-hidden',
                      isExpanded
                        ? 'border-primary/40 shadow-xl'
                        : 'border-border/60 hover:border-primary/35'
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(index)}
                      aria-expanded={isExpanded}
                      aria-controls={detailsId}
                      className="w-full text-left p-4 sm:p-5 flex items-start justify-between gap-4 cursor-pointer hover:bg-muted/20 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/50"
                    >
                      <div className="min-w-0 flex-1">
                        <h3 className="text-base sm:text-lg font-semibold text-foreground leading-snug break-words">
                          {exp.title}
                        </h3>
                        <p className="text-sm font-medium text-primary mt-1 break-words">
                          {exp.company}
                        </p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-2">
                          <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
                          <span>{exp.period}</span>
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className={cn(
                          'mt-0.5 flex-shrink-0 w-8 h-8 rounded-lg border flex items-center justify-center transition-colors duration-200',
                          isExpanded
                            ? 'bg-primary/10 border-primary/40 text-primary'
                            : 'bg-muted/40 border-border/50 text-muted-foreground group-hover:text-foreground group-hover:border-border'
                        )}
                      >
                        <ChevronDown
                          className={cn(
                            'w-4 h-4 transition-transform duration-300 ease-out',
                            isExpanded && 'rotate-180'
                          )}
                        />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          id={detailsId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-0">
                            <div className="border-t border-border/50 pt-4">
                              <ul className="space-y-2.5">
                                {exp.bullets.map((bullet, bulletIndex) => (
                                  <li
                                    key={bulletIndex}
                                    className="text-sm text-muted-foreground leading-relaxed flex items-start gap-2.5"
                                  >
                                    <span className="w-1.5 h-1.5 bg-gradient-to-r from-primary to-purple-500 rounded-full mt-2 flex-shrink-0" />
                                    <span>{bullet}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;