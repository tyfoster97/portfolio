import React from 'react'
import { AccordionRoot, AccordionItem, AccordionItemTrigger, AccordionItemContent, Box } from '@chakra-ui/react'

type Props = {
  summary: React.ReactNode
  details: React.ReactNode
}

const SiteAccordion = ({ summary, details }: Props) => {
  return (
    <AccordionRoot collapsible mb={3}>
      <AccordionItem
        value='item'
        border='1px solid'
        borderColor='whiteAlpha.100'
        borderRadius='lg'
        overflow='hidden'
      >
        <AccordionItemTrigger
          px={5}
          py={4}
          bg='whiteAlpha.50'
          _hover={{ bg: 'whiteAlpha.100' }}
          transition='background 0.2s'
          cursor='pointer'
        >
          <Box flex='1' textAlign='left'>
            {summary}
          </Box>
        </AccordionItemTrigger>
        <AccordionItemContent
          px={5}
          py={4}
          bg='rgba(255,255,255,0.03)'
          borderTop='1px solid'
          borderColor='whiteAlpha.100'
        >
          {details}
        </AccordionItemContent>
      </AccordionItem>
    </AccordionRoot>
  )
}

export default SiteAccordion
