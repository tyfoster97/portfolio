import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import NavButtons from '../NavButtons/NavButtons'

const SiteHeader = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0f0f0f]/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className='max-w-5xl mx-auto px-6 h-16 flex items-center justify-between'>
        {/* Logo */}
        <Link
          to='/'
          className='text-white font-bold text-xl tracking-tight hover:text-indigo-400 transition-colors duration-200'
        >
          Ty Foster
        </Link>

        {/* Desktop nav */}
        <div className='hidden md:flex'>
          <NavButtons />
        </div>

        {/* Mobile hamburger */}
        <button
          className='md:hidden text-slate-300 hover:text-white p-2 transition-colors duration-200'
          onClick={() => setMenuOpen((v) => !v)}
          aria-label='Toggle menu'
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
            </svg>
          ) : (
            <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6h16M4 12h16M4 18h16' />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className='md:hidden bg-[#0f0f0f]/98 border-t border-white/10 px-6'>
          <NavButtons vertical onNavigate={() => setMenuOpen(false)} />
        </div>
      )}
    </header>
  )
}

export default SiteHeader
