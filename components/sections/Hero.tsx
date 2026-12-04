'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Mail, Download } from 'lucide-react'
import { PORTFOLIO_DATA } from '@/lib/constants'
import { slideInUp, slideInLeft, slideInRight, fadeIn } from '@/lib/animations'
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const roles = ['Full Stack Developer', 'React Developer', 'Angular Developer', 'Node.js Developer', 'ASP.NET Developer']

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 pb-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-[60%_40%] gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={slideInLeft}
            className="z-10"
          >
            {/* Greeting */}
            <motion.div
              variants={fadeIn}
              className="mb-6"
            >
              <span className="text-sm font-semibold text-primary uppercase tracking-widest">
                Welcome to my portfolio
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={slideInUp}
              className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight"
            >
              <span className="bg-gradient-to-r from-primary via-cyan-500 to-primary bg-clip-text text-transparent">
                {PORTFOLIO_DATA.name}
              </span>
            </motion.h1>

            {/* Rotating Role */}
            <motion.div
              variants={slideInUp}
              className="mb-6 h-16 md:h-20"
            >
              <div className="relative h-full">
                {roles.map((role, index) => (
                  <motion.div
                    key={role}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{
                      opacity: index === roleIndex ? 1 : 0,
                      y: index === roleIndex ? 0 : 20,
                    }}
                    transition={{ duration: 0.5 }}
                    className="absolute text-2xl md:text-3xl font-bold text-primary"
                  >
                    {role}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={slideInUp}
              className="text-lg text-muted-foreground mb-8 max-w-xl leading-relaxed"
            >
              {/* Building scalable, performant web applications with modern technologies. Currently interning at Codeest Software Technology, crafting digital solutions that matter. */}
              Building modern, scalable web applications with a focus on performance and user experience.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={slideInUp}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="#projects"
                  className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-lg transition-all"
                >
                  View My Work
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href={`mailto:${PORTFOLIO_DATA.email}`}
                  className="inline-flex items-center gap-2 px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-all"
                >
                  Get In Touch
                  <Mail className="w-4 h-4" />
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href={PORTFOLIO_DATA.resume}
                  download
                  target="_blank"
                  className="inline-flex items-center gap-2 px-8 py-3 border-2 border-border rounded-lg font-semibold hover:bg-border/10 transition-all"
                >
                  Download Resume
                  <Download className="w-4 h-4" />
                </Link>
              </motion.div>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={slideInUp}
              className="flex items-center gap-6"
            >
              <span className="text-sm text-muted-foreground">Follow me:</span>
              <div className="flex gap-4">
                {[
                  { icon: FaGithub, url: PORTFOLIO_DATA.github, label: 'GitHub' },
                  { icon: FaLinkedin, url: PORTFOLIO_DATA.linkedin, label: 'LinkedIn' },
                  { icon: FaEnvelope, url: `mailto:${PORTFOLIO_DATA.email}`, label: 'Email' },
                ].map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.url}
                    target={social.label !== 'Email' ? '_blank' : undefined}
                    rel={social.label !== 'Email' ? 'noopener noreferrer' : undefined}
                    whileHover={{ scale: 1.2, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-all"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Decorative Elements */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={slideInRight}
            className="relative h-96 md:h-full"
          >
            {/* Animated background elements */}
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Gradient blob */}
              <motion.div
                animate={{
                  x: [0, 20, -20, 0],
                  y: [0, 30, -30, 0],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute w-64 h-64 bg-gradient-to-r from-primary/20 to-cyan-500/20 rounded-full blur-3xl"
              />

              {/* Tech stack icons grid */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className="absolute w-80 h-80"
              >
                {/* Icon placeholders */}
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <motion.div
                    key={i}
                    className="absolute w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary font-bold text-xs border border-primary/20"
                    style={{
                      transform: `rotate(${(i * 60)}deg) translateY(-120px)`,
                    }}
                    animate={{
                      y: [0, -10, 0],
                      boxShadow: [
                        'none',
                        '0 10px 25px rgba(37, 99, 235, 0.2)',
                        'none',
                      ],
                    }}
                    transition={{
                      duration: 3,
                      delay: i * 0.2,
                      repeat: Infinity,
                    }}
                  >
                    {['React', 'Node', 'SQL', 'Angular', 'ASP', 'JS'][i]}
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
