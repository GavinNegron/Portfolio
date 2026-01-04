'use client'

import { useState, useEffect, useRef } from 'react'
import { scrollTo } from '@/utils/scrollTo'
import './styles.sass'

const NavbarLanding = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [borderScale, setBorderScale] = useState(0)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navbarRef = useRef<HTMLDivElement>(null)

  const toggleMenu = () => setIsMenuOpen(prev => !prev)
  const handleMenuClose = () => setIsMenuOpen(false)

  const ticking = useRef(false)
  useEffect(() => {
    const handleScroll = () => {
      if (!ticking.current) {
        ticking.current = true
        requestAnimationFrame(() => {
          const scrollPosition = window.scrollY
          setIsScrolled(scrollPosition > 10)
          const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
          const scrollPercentage = scrollHeight > 0 ? scrollPosition / scrollHeight : 0
          setBorderScale(scrollPercentage)
          ticking.current = false
        })
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => { window.removeEventListener('scroll', handleScroll) }
  }, [])

  return (
    <div className={`navbar ${isScrolled ? 'navbar--scrolled' : ''} no-select`} ref={navbarRef}>
      <div className='navbar__progress' style={{ transform: `scaleX(${borderScale})` }} />
      <div className='navbar__container'>
        <div className='navbar__logo cursor-p'>
          <span className='navbar__logo-link' onClick={() => scrollTo('top')}><span>GavinNegron</span><span className='navbar__logo-dev'>.dev</span></span>
        </div>
        <div className={`navbar__links ${isMenuOpen ? 'navbar__links--open' : ''}`}>
          <div className='navbar__nav-items'>
            <span className='navbar__link' onClick={() => { handleMenuClose(); scrollTo('tech') }}>Tech Stack</span>
            <span className='navbar__link' onClick={() => { handleMenuClose(); scrollTo('projects') }}>Projects</span>
            <span className='navbar__link' onClick={() => { handleMenuClose(); scrollTo('services') }}>Services</span>
          </div>
          <div className='navbar__menu-cta-mobile'>
            <button className='navbar__cta' onClick={() => { handleMenuClose(); scrollTo('contact') }}>Contact Me</button>
          </div>
        </div>
        <div className='navbar__actions'>
          <button className='navbar__cta navbar__cta--desktop' onClick={() => scrollTo('contact')}>Contact Me</button>
        </div>
        <button className='navbar__hamburger' onClick={toggleMenu} aria-label='Toggle menu'>
          <div className={`navbar__hamburger-line ${isMenuOpen ? 'navbar__hamburger-line--open' : ''}`} />
          <div className={`navbar__hamburger-line ${isMenuOpen ? 'navbar__hamburger-line--open' : ''}`} />
          <div className={`navbar__hamburger-line ${isMenuOpen ? 'navbar__hamburger-line--open' : ''}`} />
        </button>
      </div>
    </div>
  )
}

export default NavbarLanding
