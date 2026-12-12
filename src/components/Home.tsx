import React from 'react'
import { Link } from 'react-router-dom'
import SiteHeader from './utils/Header/Header'

const Home = () => {
  return (
    <div className='min-h-screen bg-[#0f0f0f] text-slate-100 flex flex-col'>
      <SiteHeader />
      <main className='flex-1 flex items-center justify-center px-6'>
        <div className='text-center max-w-2xl'>
          <h1 className='text-5xl sm:text-7xl font-bold text-white mb-6 leading-tight'>
            Hi, I'm{' '}
            <span className='text-indigo-400'>Ty Foster</span>
          </h1>
          <p className='text-xl text-slate-400 mb-10'>
            Full-stack developer &amp; cloud engineer
          </p>
          <div className='flex flex-col sm:flex-row gap-4 justify-center'>
            <Link
              to='/projects'
              className='inline-block px-8 py-3 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white font-semibold transition-all duration-200 shadow-lg shadow-indigo-500/25'
            >
              View Projects
            </Link>
            <Link
              to='/about'
              className='inline-block px-8 py-3 rounded-lg border border-white/20 hover:border-white/40 hover:bg-white/5 text-white font-semibold transition-all duration-200'
            >
              About Me
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Home
