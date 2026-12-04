'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin,ExternalLink } from 'lucide-react'
import Link from 'next/link'
import { PORTFOLIO_DATA } from '@/lib/constants'
import { containerVariants, itemVariants } from '@/lib/animations'
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export function Contact() {
  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: PORTFOLIO_DATA.email,
      href: `mailto:${PORTFOLIO_DATA.email}`,
    },
    {
      icon: Phone,
      label: 'Phone',
      value: PORTFOLIO_DATA.phone,
      href: `tel:${PORTFOLIO_DATA.phone}`,
    },
    {
      icon: MapPin,
      label: 'Location',
      value: PORTFOLIO_DATA.location,
      href: '#',
    },
  ]

  return (
    <section id="contact" className="py-20 md:py-32 bg-card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2">
            Let&apos;s Work Together
          </h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            I&apos;m always interested in hearing about new projects and opportunities. Feel free to reach out!
          </p>
        </motion.div>

        {/* Contact Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={containerVariants}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        >
          {contactMethods.map((method) => {
            const Icon = method.icon

            return (
              <motion.div
                key={method.label}
                variants={itemVariants}
                whileHover={{
                  y: -8,
                  boxShadow: '0 20px 40px rgba(37, 99, 235, 0.1)',
                }}
                className="p-8 rounded-lg border border-border/40 hover:border-primary/50 bg-background transition-all"
              >
                <Icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {method.label}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {method.value}
                </p>
                {method.href !== '#' && (
                  <Link
                    href={method.href}
                    target={method.label !== 'Location' ? '_blank' : undefined}
                    rel={method.label !== 'Location' ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-semibold transition-colors"
                  >
                    {method.label === 'Email' ? 'Send Email' : method.label === 'Phone' ? 'Call Me' : 'View Map'}
                    <ExternalLink className="w-4 h-4" />
                  </Link>
                )}
              </motion.div>
            )
          })}
        </motion.div>

        {/* Social Links & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="p-12 rounded-lg border border-primary/20 bg-gradient-to-r from-primary/5 to-cyan-500/5 text-center"
        >
          <h3 className="text-2xl font-bold text-foreground mb-6">
            Connect With Me On Social Media
          </h3>

          <div className="flex justify-center gap-6 mb-8">
            {[
              {
                icon: FaGithub,
                url: PORTFOLIO_DATA.github,
                label: 'GitHub',
                color: 'hover:text-gray-700 dark:hover:text-gray-300',
              },
              {
                icon: FaLinkedin,
                url: PORTFOLIO_DATA.linkedin,
                label: 'LinkedIn',
                color: 'hover:text-blue-600',
              },
              {
                icon: FaEnvelope,
                url: `mailto:${PORTFOLIO_DATA.email}`,
                label: 'Email',
                color: 'hover:text-red-600',
              },
            ].map((social) => {
              const Icon = social.icon

              return (
                <motion.a
                  key={social.label}
                  href={social.url}
                  target={social.label !== 'Email' ? '_blank' : undefined}
                  rel={social.label !== 'Email' ? 'noopener noreferrer' : undefined}
                  whileHover={{ scale: 1.15, y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-4 rounded-lg bg-background border-2 border-primary/20 text-primary transition-all ${social.color}`}
                  aria-label={social.label}
                >
                  <Icon className="w-6 h-6" />
                </motion.a>
              )
            })}
          </div>

          <p className="text-muted-foreground mb-6">
            Whether you have a project to discuss, a job opportunity, or just want to say hello, I&apos;d love to hear from you!
          </p>

          <motion.a
            href={`mailto:${PORTFOLIO_DATA.email}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-10 py-4 bg-primary text-primary-foreground rounded-lg font-bold text-lg hover:shadow-lg transition-all"
          >
            <Mail className="w-5 h-5" />
            Send Me an Email
          </motion.a>
        </motion.div>

        {/* Footer CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-muted-foreground">
            📧 I typically respond to messages within 24 hours
          </p>
          <p className="text-sm text-muted-foreground">
            💼 Open to full-time positions, freelance projects, and collaborations
          </p>
        </motion.div>
      </div>
    </section>
  )
}
