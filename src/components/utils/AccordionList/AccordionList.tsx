import React from 'react'
import { Box, Heading, Flex, Badge } from '@chakra-ui/react'
import List from '../../../utils/List'
import SiteAccordion from '../Accordion/Accordion'

type Props = {
  items: List<List<string>>
}

const AccordionList = ({ items }: Props) => {
  return (
    <Box w='full'>
      <Heading size='3xl' color='white' mb={10}>
        {items.name}
      </Heading>
      {items.items &&
        items.items.map((listItems) => (
          <SiteAccordion
            key={`${items.name}-${listItems.name}`}
            summary={
              <Box fontSize='md' fontWeight='semibold' color='white'>
                {listItems.name}
              </Box>
            }
            details={
              <Flex wrap='wrap' gap={2}>
                {listItems.items &&
                  listItems.items.map((item) => (
                    <Badge
                      key={`${listItems.name}-${item}`}
                      px={3}
                      py={1}
                      borderRadius='full'
                      fontSize='sm'
                      fontWeight='medium'
                      bg='rgba(99,102,241,0.2)'
                      color='brand.300'
                      border='1px solid'
                      borderColor='rgba(99,102,241,0.3)'
                    >
                      {item}
                    </Badge>
                  ))}
              </Flex>
            }
          />
        ))}
    </Box>
  )
}

AccordionList.defaultProps = {
  items: {
    name: 'List',
    items: [{ name: 'item', items: ['details'] }],
  },
}

export default AccordionList
