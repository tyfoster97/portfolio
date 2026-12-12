import React, { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'

// TODO: redesign - was MUI Grid/Typography + makeStyles; useHistory -> useNavigate

import NavButtons from '../NavButtons/NavButtons'

const SiteHeader = () => {
  const navigate = useNavigate()
  const handleClick = useCallback(() => navigate('/'), [navigate])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      <h2
        style={{ cursor: 'pointer', textAlign: 'center' }}
        onClick={handleClick}
      >
        Ty Foster
      </h2>
      <NavButtons />
    </div>
  )
}

export default SiteHeader
