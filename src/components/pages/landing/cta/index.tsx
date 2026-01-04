'use client'
import { motion } from 'framer-motion'
import { scrollTo } from '@/utils/scrollTo'
import './styles.sass'

export default function CTA() {

  return (
    <section className='section-cta no-select'>
      <div className='section-cta__header'>
        <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className='section-cta__header-intro'>
          Hey! I&apos;m
        </motion.span>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className='section-cta__header-name'>
          Gavin Negron
        </motion.h1>
        <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className='section-cta__header-tag'>
          &lt;Full-Stack Developer/&gt;
        </motion.span>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }} className='section-cta__header-description'>
          I&apos;m a full-stack developer from Cleveland, Ohio who enjoys crafting stunning, high-performance websites and apps.
        </motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.5 }} className='section-cta__buttons'>
          <button onClick={() => scrollTo('contact')} className='cta-button primary'>Contact Me</button>
          <button onClick={() => scrollTo('projects')} className='cta-button secondary'>View Projects</button>
        </motion.div>
      </div>
    </section>
  )
}