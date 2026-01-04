'use client'
import { useEffect } from 'react'
import NavbarLanding from '@/components/layout/navbar/LandingNavbar'
import CTA from '@/components/pages/landing/cta'
import Tech from '@/components/pages/landing/tech'
import Contact from '@/components/pages/landing/contact'
// import Projects from '@/components/pages/landing/projects'
// import Services from '@/components/pages/landing/services'
import './styles.sass'

function useMobileScrollFix() {
  useEffect(() => {
    if (typeof window === 'undefined') return
    const path = window.location.pathname
    const parts = path.split('/')
    const lastPart = parts[parts.length - 1]
    const section = document.getElementById(lastPart)
    if (section && window.innerWidth < 768) {
      setTimeout(() => {
        section.scrollIntoView({ behavior: 'auto', block: 'start' })
      }, 300)
    }
  }, [])
}

function useSectionSyncNoHash() {
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('section[id]')) as HTMLElement[]
    const onScroll = () => {
      const scrollY = window.scrollY + window.innerHeight / 2
      for (const sec of sections) {
        const top = sec.offsetTop
        const bottom = top + sec.offsetHeight
        if (scrollY >= top && scrollY < bottom) {
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
}

export default function Page() {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = window.innerWidth < 768 ? 'manual' : 'auto'
      }
    }
  }, [])

  useMobileScrollFix()
  useSectionSyncNoHash()

  return (
    <div className='landing-page dark-mode'>
      <NavbarLanding />
      <main className='d-flex flex-col'>
        <div className='landing-page__inner'>
          <div className='moving-border-left' />
          <div className='moving-border-right' />
          <CTA />
          <Tech />
          <Contact />
        </div>
      </main>
      <footer className='footer'>
        <div className='footer__item'>
          <span>&copy; 2025 Gavin Negron. All rights reserved.</span>
        </div>
        <div className='footer__item'>
          <span>
            Built with <a target='_blank' rel='noopener noreferrer' href='https://nextjs.org/'>Next.JS</a>
          </span>
        </div>
        <div className='footer__item'>
          <a href='/privacy' target='_blank' rel='noopener noreferrer'>Privacy Policy</a>
          {' | '}
          <a href='/terms' target='_blank' rel='noopener noreferrer'>Terms and Conditions</a>
        </div>
      </footer>
    </div>
  )
}