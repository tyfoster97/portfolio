import React from 'react'
import { PageWrapper } from '../utils'
import ABOUT from './data'

const About = () => {
  return (
    <PageWrapper>
      <>
        <h1 className='text-4xl font-bold text-white mb-10'>{ABOUT.name}</h1>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          {ABOUT.items &&
            ABOUT.items.map((category) => (
              <div
                key={category.name}
                className='rounded-xl border border-white/10 bg-white/5 p-6 hover:border-indigo-500/40 hover:bg-white/[0.07] transition-all duration-200'
              >
                <h2 className='text-lg font-semibold text-indigo-300 mb-4'>
                  {category.name}
                </h2>
                <div className='flex flex-wrap gap-2'>
                  {category.items &&
                    category.items.map((item) => (
                      <span
                        key={`${category.name}-${item}`}
                        className='px-3 py-1 rounded-full text-sm font-medium bg-white/10 text-slate-300 border border-white/10'
                      >
                        {item}
                      </span>
                    ))}
                </div>
              </div>
            ))}
        </div>
      </>
    </PageWrapper>
  )
}

export default About
