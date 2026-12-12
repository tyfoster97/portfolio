import React from 'react'
import { Heading, SimpleGrid, Box, Flex, Badge } from '@chakra-ui/react'
import { PageWrapper } from '../utils'
import ABOUT from './data'

const About = () => {
  return (
    <PageWrapper>
      <>
        <Heading size='3xl' color='white' mb={10}>
          {ABOUT.name}
        </Heading>
        <SimpleGrid columns={{ base: 1, md: 2 }} gap={6}>
          {ABOUT.items &&
            ABOUT.items.map((category) => (
              <Box
                key={category.name}
                borderRadius='xl'
                border='1px solid'
                borderColor='whiteAlpha.100'
                bg='whiteAlpha.50'
                p={6}
                transition='all 0.2s'
                _hover={{
                  borderColor: 'rgba(99,102,241,0.4)',
                  bg: 'rgba(255,255,255,0.07)',
                }}
              >
                <Heading size='sm' color='brand.300' mb={4}>
                  {category.name}
                </Heading>
                <Flex wrap='wrap' gap={2}>
                  {category.items &&
                    category.items.map((item) => (
                      <Badge
                        key={`${category.name}-${item}`}
                        px={3}
                        py={1}
                        borderRadius='full'
                        fontSize='sm'
                        fontWeight='medium'
                        bg='whiteAlpha.100'
                        color='gray.300'
                        border='1px solid'
                        borderColor='whiteAlpha.100'
                      >
                        {item}
                      </Badge>
                    ))}
                </Flex>
              </Box>
            ))}
        </SimpleGrid>
      </>
    </PageWrapper>
  )
}

export default About
