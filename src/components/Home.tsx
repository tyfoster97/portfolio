import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Box, Flex, Heading, Text, Button, HStack } from '@chakra-ui/react'
import SiteHeader from './utils/Header/Header'

const Home = () => {
  const navigate = useNavigate()

  return (
    <Box minH='100vh' bg='#0f0f0f' color='gray.100'>
      <SiteHeader />
      <Flex
        as='main'
        flex={1}
        direction='column'
        align='center'
        justify='center'
        minH='100vh'
        px={6}
      >
        <Box textAlign='center' maxW='2xl'>
          <Heading
            as='h1'
            fontSize={{ base: '5xl', sm: '7xl' }}
            fontWeight='bold'
            color='white'
            mb={6}
            lineHeight='tight'
          >
            Hi, I'm{' '}
            <Box as='span' color='brand.400'>
              Ty Foster
            </Box>
          </Heading>
          <Text fontSize='xl' color='gray.400' mb={10}>
            Full-stack developer &amp; cloud engineer
          </Text>
          <HStack
            gap={4}
            justify='center'
            flexWrap='wrap'
          >
            <Button
              size='lg'
              bg='brand.500'
              color='white'
              px={8}
              _hover={{ bg: 'brand.600' }}
              transition='all 0.2s'
              boxShadow='0 10px 25px rgba(99,102,241,0.25)'
              onClick={() => navigate('/projects')}
            >
              View Projects
            </Button>
            <Button
              size='lg'
              variant='outline'
              borderColor='whiteAlpha.300'
              color='white'
              px={8}
              _hover={{ borderColor: 'whiteAlpha.500', bg: 'whiteAlpha.100' }}
              transition='all 0.2s'
              onClick={() => navigate('/about')}
            >
              About Me
            </Button>
          </HStack>
        </Box>
      </Flex>
    </Box>
  )
}

export default Home
