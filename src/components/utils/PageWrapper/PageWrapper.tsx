import React from 'react'

// TODO: redesign - was MUI Grid + makeStyles with tardis background color

import SiteHeader from '../Header/Header'

type Props = {
  children: JSX.Element
}

const PageWrapper = ({ children }: Props) => {
  return (
    <div style={{ minHeight: '100vh', paddingBottom: '5rem' }}>
      <div style={{ marginLeft: 'auto', marginRight: 'auto', maxWidth: '800px' }}>
        <SiteHeader />
      </div>
      <div style={{ marginLeft: 'auto', marginRight: 'auto', maxWidth: '800px', display: 'flex', justifyContent: 'center' }}>
        {children}
      </div>
    </div>
  )
}

export default PageWrapper
