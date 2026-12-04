'use client'

import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { EXPERIENCE } from '@/lib/constants'
import { containerVariants, itemVariants } from '@/lib/animations'

export function Experience() {
  return (
    <section id="experience" className="py-20 md:py-32">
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
            Professional Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2">
            Experience & Impact
          </h2>
        </motion.div>

        {/* Experience Timeline */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={containerVariants}
          viewport={{ once: true }}
          className="space-y-8"
        >
          {EXPERIENCE.map((exp, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{
                x: 8,
              }}
              className="relative pl-8 border-l-2 border-primary/30"
            >
              {/* Timeline dot */}
              <motion.div
                animate={{
                  boxShadow: [
                    '0 0 0 0 rgba(37, 99, 235, 0.4)',
                    '0 0 0 10px rgba(37, 99, 235, 0)',
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="absolute -left-3 top-0 w-4 h-4 rounded-full bg-primary"
              />

              {/* Content Card */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-2xl font-bold text-foreground">
                    {exp.position}
                  </h3>
                  <p className="text-lg text-primary font-semibold">
                    {exp.company}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {exp.duration} • {exp.location}
                  </p>
                </div>

                <p className="text-muted-foreground">
                  <span className="font-semibold text-foreground">Project:</span> {exp.project}
                </p>

                <p className="text-muted-foreground leading-relaxed">
                  {exp.description}
                </p>

                {/* Responsibilities */}
                <div className="space-y-3 mt-4">
                  <p className="text-sm font-semibold text-foreground uppercase tracking-widest">
                    Key Responsibilities
                  </p>
                  <ul className="space-y-2">
                    {exp.responsibilities.map((resp, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-start gap-3 text-muted-foreground"
                      >
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 p-8 rounded-lg bg-primary/5 border border-primary/20 text-center"
        >
          <p className="text-lg font-semibold text-foreground mb-2">
            Actively Looking for Opportunities
          </p>
          <p className="text-muted-foreground">
            Open to exciting Full Stack Developer roles. Let&apos;s discuss how I can contribute to your team!
          </p>
        </motion.div>
      </div>
    </section>
  )
}
