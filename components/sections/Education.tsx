'use client'

import { motion } from 'framer-motion'
import { BookOpen, GraduationCap, Medal } from 'lucide-react'
import { EDUCATION } from '@/lib/constants'
import { containerVariants, itemVariants } from '@/lib/animations'

export function Education() {
  return (
    <section id="education" className="py-20 md:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">
            Academic Background
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2">
            Education & Milestones
          </h2>
        </motion.div>

        {/* Education Timeline */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={containerVariants}
          viewport={{ once: true }}
          className="space-y-8"
        >
          {EDUCATION.map((edu, index) => {
            const IconComponent = [GraduationCap, Medal, BookOpen][index]

            return (
              <motion.div
                key={edu.degree}
                variants={itemVariants}
                whileHover={{ x: 8 }}
                className="relative pl-12 border-l-2 border-cyan-500/30"
              >
                {/* Timeline dot */}
                <motion.div
                  animate={{
                    boxShadow: [
                      '0 0 0 0 rgba(6, 182, 212, 0.4)',
                      '0 0 0 10px rgba(6, 182, 212, 0)',
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.3,
                  }}
                  className="absolute -left-5 top-0 w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center text-background"
                >
                  <IconComponent className="w-4 h-4" />
                </motion.div>

                {/* Content Card */}
                <div className="p-6 rounded-lg bg-card border border-border/40 hover:border-cyan-500/50 transition-all">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-2xl font-bold text-foreground">
                      {edu.degree}
                    </h3>
                    {edu.cgpa && (
                      <motion.span
                        whileHover={{ scale: 1.1 }}
                        className="px-4 py-2 rounded-lg bg-primary/10 text-primary font-bold"
                      >
                        CGPA: {edu.cgpa}
                      </motion.span>
                    )}
                  </div>

                  <p className="text-lg text-cyan-500 font-semibold mb-1">
                    {edu.institution}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-3">
                    <span>{edu.duration || edu.year}</span>
                    {edu.percentage && <span>•</span>}
                    {edu.percentage && (
                      <span className="text-primary font-semibold">
                        Percentage: {edu.percentage}
                      </span>
                    )}
                  </div>

                  {edu.details && (
                    <p className="text-muted-foreground">
                      {edu.details}
                    </p>
                  )}
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Academic Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            {
              label: 'Merit Scholarship',
              value: 'Sou. Shantadevi D. Patil',
              icon: '🎖️',
            },
            {
              label: 'Current CGPA',
              value: '9.05 / 10',
              icon: '📊',
            },
            {
              label: 'Graduation',
              value: '2026',
              icon: '🎓',
            },
          ].map((highlight) => (
            <motion.div
              key={highlight.label}
              whileHover={{ scale: 1.05, y: -4 }}
              className="p-6 rounded-lg border border-primary/20 bg-gradient-to-br from-primary/5 to-cyan-500/5 text-center"
            >
              <div className="text-4xl mb-3">{highlight.icon}</div>
              <p className="text-sm font-semibold text-muted-foreground mb-1">
                {highlight.label}
              </p>
              <p className="text-lg font-bold text-foreground">
                {highlight.value}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
