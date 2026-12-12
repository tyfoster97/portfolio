import React from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { HStack, Stack, Link } from '@chakra-ui/react'

type Props = {
  vertical?: boolean
  onNavigate?: () => void
}

const NavButtons = ({ vertical = false, onNavigate }: Props) => {
  const linkStyle = {
    color: 'gray.300',
    fontWeight: 'medium',
    transition: 'color 0.2s',
    _hover: { color: 'brand.400', textDecoration: 'none' },
  }

  const links = [
    { to: '/', label: 'Home', external: false },
    { to: '/about', label: 'About', external: false },
    { to: '/projects', label: 'Projects', external: false },
    { to: 'https://github.com/tyfoster97', label: 'GitHub', external: true },
    { to: 'https://linkedin.com/in/ty-foster', label: 'LinkedIn', external: true },
  ]

  const Wrapper = vertical ? Stack : HStack

  return (
    <nav>
      <Wrapper gap={vertical ? 4 : 6} py={vertical ? 4 : 0} align={vertical ? 'flex-start' : 'center'}>
        {links.map(({ to, label, external }) =>
          external ? (
            <Link
              key={label}
              href={to}
              target='_blank'
              rel='noopener noreferrer'
              {...linkStyle}
            >
              {label}
            </Link>
          ) : (
            <Link
              key={label}
              as={RouterLink}
              to={to}
              onClick={onNavigate}
              {...linkStyle}
            >
              {label}
            </Link>
          )
        )}
      </Wrapper>
    </nav>
  )
}

export default NavButtons
