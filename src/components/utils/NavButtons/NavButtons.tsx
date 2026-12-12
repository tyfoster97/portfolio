import React from 'react'
import { Link } from 'react-router-dom'

type Props = {
  vertical?: boolean
  onNavigate?: () => void
}

const NavButtons = ({ vertical = false, onNavigate }: Props) => {
  const base =
    'text-slate-300 hover:text-white font-medium transition-colors duration-200'
  const layout = vertical
    ? 'flex flex-col gap-4 py-4'
    : 'flex flex-row items-center gap-6'

  return (
    <nav className={layout}>
      <Link to='/' className={base} onClick={onNavigate}>
        Home
      </Link>
      <Link to='/about' className={base} onClick={onNavigate}>
        About
      </Link>
      <Link to='/projects' className={base} onClick={onNavigate}>
        Projects
      </Link>
      <a
        href='https://github.com/tyfoster97'
        target='_blank'
        rel='noopener noreferrer'
        className={base}
      >
        GitHub
      </a>
      <a
        href='https://linkedin.com/in/ty-foster'
        target='_blank'
        rel='noopener noreferrer'
        className={base}
      >
        LinkedIn
      </a>
    </nav>
  )
}

export default NavButtons
