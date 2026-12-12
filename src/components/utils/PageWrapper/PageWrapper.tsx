import React from 'react'
import SiteHeader from '../Header/Header'

type Props = {
  children: React.ReactNode
}

const PageWrapper = ({ children }: Props) => {
  return (
    <div className='min-h-screen bg-[#0f0f0f] text-slate-100'>
      <SiteHeader />
      <main className='max-w-5xl mx-auto px-6 pt-24 pb-20'>{children}</main>
    </div>
  )
}

export default PageWrapper
