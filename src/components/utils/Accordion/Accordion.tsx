import React, { useState } from 'react'

// TODO: redesign - was MUI Accordion/AccordionSummary/AccordionDetails + ExpandMoreIcon

type Props = {
  summary: JSX.Element
  details: JSX.Element
}

const SiteAccordion = ({ summary, details }: Props) => {
  const [open, setOpen] = useState(false)

  return (
    <div style={{ width: '100%', marginBottom: '0.75rem' }}>
      <div
        onClick={() => setOpen((v) => !v)}
        style={{ cursor: 'pointer', padding: '0.5rem' }}
      >
        {summary}
        <span style={{ float: 'right' }}>{open ? '▲' : '▼'}</span>
      </div>
      {open && <div style={{ padding: '0.5rem' }}>{details}</div>}
    </div>
  )
}

export default SiteAccordion
