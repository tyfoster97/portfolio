import React from 'react'
import { useNavigate } from 'react-router-dom'

// TODO: redesign - was MUI Button/Grid + makeStyles; useHistory -> useNavigate

const NavButtons = () => {
  const navigate = useNavigate()

  return (
    <div style={{ display: 'flex', justifyContent: 'space-evenly', flexWrap: 'wrap' }}>
      <button style={{ margin: '0.5rem' }} onClick={() => navigate('/about')}>
        About
      </button>
      <a
        style={{ margin: '0.5rem' }}
        href='https://github.com/tyfoster97'
        target='_blank'
        rel='noopener noreferrer'
      >
        GitHub
      </a>
      <a
        style={{ margin: '0.5rem' }}
        href='https://linkedin.com/in/ty-foster'
        target='_blank'
        rel='noopener noreferrer'
      >
        LinkedIn
      </a>
      <button style={{ margin: '0.5rem' }} onClick={() => navigate('/projects')}>
        Projects
      </button>
    </div>
  )
}

export default NavButtons
