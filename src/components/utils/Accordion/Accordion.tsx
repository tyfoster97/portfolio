import React, { useState } from 'react'

type Props = {
  summary: React.ReactNode
  details: React.ReactNode
}

const SiteAccordion = ({ summary, details }: Props) => {
  const [open, setOpen] = useState(false)

  return (
    <div className='border border-white/10 rounded-lg mb-3 overflow-hidden'>
      <button
        className='w-full flex items-center justify-between px-5 py-4 text-left bg-white/5 hover:bg-white/10 transition-colors duration-200 cursor-pointer'
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span className='flex-1'>{summary}</span>
        <svg
          className={`w-5 h-5 text-indigo-400 flex-shrink-0 ml-3 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 9l-7 7-7-7' />
        </svg>
      </button>
      {open && (
        <div className='px-5 py-4 bg-white/[0.03] border-t border-white/10'>
          {details}
        </div>
      )}
    </div>
  )
}

export default SiteAccordion
