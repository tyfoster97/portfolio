import React from 'react'

// TODO: redesign - was MUI Grid/Typography/Chip + makeStyles

import List from '../../../utils/List'
import SiteAccordion from '../Accordion/Accordion'

type Props = {
  items: List<List<string>>
}

const AccordionList = ({ items }: Props) => {
  return (
    <div style={{ maxWidth: '600px', textAlign: 'center' }}>
      <h2>{items.name}</h2>
      {items.items &&
        items.items.map((listItems) => {
          return (
            <SiteAccordion
              key={`${items.name}-${listItems.name}`}
              summary={<span style={{ fontWeight: 'bold' }}>{listItems.name}</span>}
              details={
                <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                  {listItems.items &&
                    listItems.items.map((item) => {
                      return (
                        <span
                          key={`${listItems.name}-${item}`}
                          style={{ margin: '0.25rem', padding: '0.25rem 0.5rem', border: '1px solid #ccc', borderRadius: '1rem' }}
                        >
                          {item}
                        </span>
                      )
                    })}
                </div>
              }
            />
          )
        })}
    </div>
  )
}

AccordionList.defaultProps = {
  items: {
    name: 'List',
    items: [{ name: 'item', items: ['details'] }],
  },
}

export default AccordionList
