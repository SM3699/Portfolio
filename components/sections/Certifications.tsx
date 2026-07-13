'use client'

import { motion } from 'framer-motion'
import * as LucideIcons from 'lucide-react'
import { CERTIFICATIONS } from '@/lib/constants'
import { containerVariants, itemVariants } from '@/lib/animations'

export function Certifications() {
  const getIcon = (iconName: string) => {
    const icons: { [key: string]: any } = {
      Brain: LucideIcons.Brain,
      BarChart3: LucideIcons.BarChart3,
      Cloud: LucideIcons.Cloud,
      Shield: LucideIcons.Shield,
      Wifi: LucideIcons.Wifi,
      Code: LucideIcons.Code,
    }
    return icons[iconName] || LucideIcons.Award
  }

  return (
    <section id="certifications" className="py-20 md:py-32 bg-card">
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
            Professional Development
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2">
            Certifications & Achievements
          </h2>
        </motion.div>

        {/* Certifications Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={containerVariants}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {CERTIFICATIONS.map((cert, index) => {
            const IconComponent = getIcon(cert.icon)

            return (
              <motion.div
                key={cert.title}
                variants={itemVariants}
                whileHover={{
                  y: -8,
                  boxShadow: '0 20px 40px rgba(37, 99, 235, 0.1)',
                }}
                className="group relative p-6 rounded-lg border border-border/40 hover:border-primary/50 bg-background transition-all overflow-hidden"
              >
                {/* Background gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Content */}
                <div className="relative z-10">
                  <motion.div
                    animate={{
                      rotate: [0, -5, 5, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.2,
                    }}
                    className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors"
                  >
                    <IconComponent className="w-8 h-8 text-primary" />
                  </motion.div>

                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {cert.title}
                  </h3>

                  <p className="text-sm text-muted-foreground mb-3">
                    {cert.provider}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                      {cert.year}
                    </span>
                    <motion.div
                      animate={{
                        x: [0, 4, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                    >
                      <svg
                        className="w-5 h-5 text-primary"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { number: '6+', label: 'Certifications' },
            { number: '9.05', label: 'CGPA' },
            { number: '2026', label: 'Graduation Year' },
            { number: '100%', label: 'Commitment' },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.05 }}
              className="p-6 rounded-lg border border-primary/20 bg-primary/5 text-center"
            >
              <p className="text-2xl font-bold text-primary mb-2">
                {stat.number}
              </p>
              <p className="text-sm text-muted-foreground">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
