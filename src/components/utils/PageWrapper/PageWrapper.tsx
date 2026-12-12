import React from 'react'
import { Box, Container } from '@chakra-ui/react'
import SiteHeader from '../Header/Header'

type Props = {
  children: React.ReactNode
}

const PageWrapper = ({ children }: Props) => {
  return (
    <Box minH='100vh' bg='#0f0f0f' color='gray.100'>
      <SiteHeader />
      <Container as='main' maxW='5xl' px={6} pt={24} pb={20}>
        {children}
      </Container>
    </Box>
  )
}

export default PageWrapper
