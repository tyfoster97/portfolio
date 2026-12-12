import React from 'react'

// TODO: redesign - was MUI Card/CardActions/CardContent/Grid/Typography + makeStyles

import { NavButtons } from './utils'

const Home = () => {
  return (
    <main style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <div style={{ padding: '1.5rem', maxWidth: '600px', width: '80%' }}>
        <h1 style={{ textAlign: 'center' }}>Ty Foster</h1>
        <NavButtons />
      </div>
    </main>
  )
}

export default Home
