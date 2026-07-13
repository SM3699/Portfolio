'use client'

import { motion } from 'framer-motion'
import { MapPin, Briefcase, BookOpen, Sparkles } from 'lucide-react'
import { PORTFOLIO_DATA } from '@/lib/constants'
import { containerVariants, itemVariants } from '@/lib/animations'

export function About() {
  const highlights = [
    {
      icon: BookOpen,
      label: 'Education',
      value: 'B.Tech CSE (2026)',
      detail: 'CGPA: 9.05',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Vashi, Sangli, Maharashtra',
      detail: 'India',
    },
    {
      icon: Briefcase,
      label: 'Current Role',
      value: 'Full Stack Intern',
      detail: 'Codeest Software Tech',
    },
    {
      icon: Sparkles,
      label: 'Passion',
      value: 'Web Development',
      detail: 'Building scalable web applications',
    },
  ]

  return (
    <section id="about" className="py-20 md:py-32 bg-card">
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
            About Me
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 text-balance">
            Full Stack Developer with a Passion for Excellence
          </h2>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Text Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={containerVariants}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <motion.p
              variants={itemVariants}
              className="text-lg text-muted-foreground leading-relaxed"
            >
              I&apos;m a passionate Full Stack Developer with expertise in building modern web applications using React, Angular, Node.js, and ASP.NET. Currently interning at Codeest Software Technology, where I&apos;m working on innovative solutions for the automotive industry.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-lg text-muted-foreground leading-relaxed"
            >
              With a strong foundation in Computer Science Engineering (CGPA: 9.05), I combine academic excellence with practical problem-solving skills. I&apos;m particularly passionate about creating scalable, performant applications that provide exceptional user experiences.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-lg text-muted-foreground leading-relaxed"
            >
              Beyond coding, I&apos;m committed to continuous learning. I&apos;ve pursued certifications in AI, Data Science, Cloud Computing, and Cybersecurity, always seeking to expand my technical horizons.
            </motion.p>

            {/* Highlights */}
            <motion.div
              variants={itemVariants}
              className="pt-6 space-y-4"
            >
              <p className="text-sm font-semibold text-primary uppercase tracking-widest">
                Key Interests
              </p>
              <div className="flex flex-wrap gap-2">
                {['Web Development', 'Full Stack', 'Performance', 'UX Design', 'Cloud Architecture'].map((interest) => (
                  <span
                    key={interest}
                    className="px-4 py-2 rounded-lg bg-primary/10 text-primary text-sm font-medium"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Highlights Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={containerVariants}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {highlights.map((highlight, index) => {
              const Icon = highlight.icon
              return (
                <motion.div
                  key={highlight.label}
                  variants={itemVariants}
                  whileHover={{
                    y: -8,
                    boxShadow: '0 20px 40px rgba(37, 99, 235, 0.1)',
                  }}
                  className="p-6 rounded-lg bg-background border border-border/40 hover:border-primary/50 transition-all"
                >
                  <Icon className="w-8 h-8 text-primary mb-4" />
                  <p className="text-sm font-semibold text-muted-foreground mb-1">
                    {highlight.label}
                  </p>
                  <h4 className="text-lg font-bold text-foreground mb-1">
                    {highlight.value}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {highlight.detail}
                  </p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
