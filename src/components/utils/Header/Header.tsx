import React, { useEffect, useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { Box, Flex, Link } from '@chakra-ui/react'
import NavButtons from '../NavButtons/NavButtons'

const SiteHeader = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <Box
      as='header'
      position='fixed'
      top={0}
      left={0}
      right={0}
      zIndex={100}
      transition='all 0.3s'
      bg={scrolled ? 'rgba(15,15,15,0.95)' : 'transparent'}
      backdropFilter={scrolled ? 'blur(12px)' : undefined}
      boxShadow={scrolled ? 'lg' : 'none'}
    >
      <Flex
        maxW='5xl'
        mx='auto'
        px={6}
        h={16}
        align='center'
        justify='space-between'
      >
        {/* Logo */}
        <Link
          as={RouterLink}
          to='/'
          color='white'
          fontWeight='bold'
          fontSize='xl'
          letterSpacing='tight'
          _hover={{ color: 'brand.400', textDecoration: 'none' }}
          transition='color 0.2s'
        >
          Ty Foster
        </Link>

        {/* Desktop nav */}
        <Box display={{ base: 'none', md: 'flex' }}>
          <NavButtons />
        </Box>

        {/* Mobile hamburger */}
        <Box
          as='button'
          display={{ base: 'flex', md: 'none' }}
          color='gray.300'
          p={2}
          transition='color 0.2s'
          _hover={{ color: 'white' }}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label='Toggle menu'
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <svg width='24' height='24' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
            </svg>
          ) : (
            <svg width='24' height='24' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6h16M4 12h16M4 18h16' />
            </svg>
          )}
        </Box>
      </Flex>

      {/* Mobile menu */}
      {menuOpen && (
        <Box
          display={{ md: 'none' }}
          bg='rgba(15,15,15,0.98)'
          borderTop='1px solid'
          borderColor='whiteAlpha.100'
          px={6}
        >
          <NavButtons vertical onNavigate={() => setMenuOpen(false)} />
        </Box>
      )}
    </Box>
  )
}

export default SiteHeader
