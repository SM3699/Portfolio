'use client'

import { motion } from 'framer-motion'
import { SKILLS } from '@/lib/constants'
import { containerVariants, itemVariants } from '@/lib/animations'

export function Skills() {
  const skillCategories = Object.entries(SKILLS)

  return (
    <section id="skills" className="py-20 md:py-32 bg-card">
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
            Technical Expertise
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2">
            Skills & Proficiencies
          </h2>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={containerVariants}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map(([category, skills]) => (
            <motion.div
              key={category}
              variants={itemVariants}
              whileHover={{
                y: -8,
                boxShadow: '0 20px 40px rgba(37, 99, 235, 0.1)',
              }}
              className="p-8 rounded-lg border border-border/40 hover:border-primary/50 hover:bg-primary/5 transition-all"
            >
              <h3 className="text-xl font-bold text-foreground mb-6">
                {category}
              </h3>

              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    viewport={{ once: true }}
                    whileHover={{
                      scale: 1.1,
                      backgroundColor: 'rgba(37, 99, 235, 0.2)',
                    }}
                    className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 p-8 rounded-lg bg-gradient-to-r from-primary/10 to-cyan-500/10 border border-primary/20"
        >
          <h3 className="text-xl font-bold text-foreground mb-4">
            Proficiency Highlights
          </h3>
          <ul className="space-y-3 text-muted-foreground">
            <li>• <span className="text-foreground font-semibold">Expert:</span> React, Node.js, JavaScript, SQL Server, REST APIs</li>
            <li>• <span className="text-foreground font-semibold">Advanced:</span> Angular, TypeScript, MongoDB, ASP.NET</li>
            <li>• <span className="text-foreground font-semibold">Intermediate:</span> C#,Docker, Git</li>
            <li>• <span className="text-foreground font-semibold">Familiar:</span> AWS, Tailwind CSS, Postman, Jira</li>
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
