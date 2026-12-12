import React from 'react'
import List from '../../../utils/List'
import SiteAccordion from '../Accordion/Accordion'

type Props = {
  items: List<List<string>>
}

const AccordionList = ({ items }: Props) => {
  return (
    <div className='w-full'>
      <h1 className='text-4xl font-bold text-white mb-10'>{items.name}</h1>
      {items.items &&
        items.items.map((listItems) => (
          <SiteAccordion
            key={`${items.name}-${listItems.name}`}
            summary={
              <span className='text-base font-semibold text-white'>
                {listItems.name}
              </span>
            }
            details={
              <div className='flex flex-wrap gap-2'>
                {listItems.items &&
                  listItems.items.map((item) => (
                    <span
                      key={`${listItems.name}-${item}`}
                      className='px-3 py-1 rounded-full text-sm font-medium bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                    >
                      {item}
                    </span>
                  ))}
              </div>
            }
          />
        ))}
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
