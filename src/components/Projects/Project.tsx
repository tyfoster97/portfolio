import React from 'react'
import {
  Box,
  Image,
  Flex,
  Heading,
  Text,
  Badge,
  Link,
  Separator,
} from '@chakra-ui/react'
import Project, { getDuration } from '../../utils/Project'

const defaultProject: Project = {
  name: 'Project',
  start: new Date(),
  description: ['the default project'],
  sourceUrl: 'https://github.com/tyfoster97',
  skills: ['typing', 'Git'],
}

type Props = {
  project: Project
}

const ProjectCard = ({ project }: Props) => {
  const { name, description, skills, sourceUrl, demoUrl, imageUrl } = project

  return (
    <Flex
      direction='column'
      borderRadius='xl'
      border='1px solid'
      borderColor='whiteAlpha.100'
      bg='whiteAlpha.50'
      p={6}
      h='full'
      transition='all 0.2s'
      _hover={{
        borderColor: 'rgba(99,102,241,0.4)',
        bg: 'rgba(255,255,255,0.07)',
      }}
    >
      {/* Header */}
      <Box mb={4}>
        <Heading as='h3' size='sm' color='white'>
          {name}
        </Heading>
        <Text fontSize='sm' color='gray.400' mt={1}>
          {getDuration(project)}
        </Text>
      </Box>

      {/* Image */}
      {imageUrl && (
        <Image
          src={imageUrl}
          alt={`${name} screenshot`}
          borderRadius='lg'
          mb={4}
          w='full'
          objectFit='cover'
        />
      )}

      {/* Description */}
      {description && description.length > 0 && (
        <Box as='ul' listStyleType='none' p={0} m={0} mb={4} flex={1}>
          {description.map((line, i) => (
            <Flex key={i} as='li' gap={2} fontSize='sm' color='gray.300' mb={1}>
              <Text as='span' color='brand.400' flexShrink={0} mt='1px'>›</Text>
              <Text as='span'>{line}</Text>
            </Flex>
          ))}
        </Box>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <Flex wrap='wrap' gap='1.5' mb={4}>
          {skills.map((skill) => (
            <Badge
              key={skill}
              px={2}
              py='0.5'
              borderRadius='full'
              fontSize='xs'
              fontWeight='medium'
              bg='rgba(99,102,241,0.2)'
              color='brand.300'
              border='1px solid'
              borderColor='rgba(99,102,241,0.3)'
            >
              {skill}
            </Badge>
          ))}
        </Flex>
      )}

      {/* Links */}
      {(demoUrl || sourceUrl) && (
        <Box mt='auto' pt={4}>
          <Separator borderColor='whiteAlpha.100' mb={4} />
          <Flex gap={3}>
            {demoUrl && (
              <Link
                href={demoUrl}
                target='_blank'
                rel='noopener noreferrer'
                fontSize='sm'
                color='brand.400'
                fontWeight='medium'
                _hover={{ color: 'brand.300', textDecoration: 'none' }}
                transition='color 0.2s'
              >
                View Demo →
              </Link>
            )}
            {sourceUrl && (
              <Link
                href={sourceUrl}
                target='_blank'
                rel='noopener noreferrer'
                fontSize='sm'
                color='brand.400'
                fontWeight='medium'
                _hover={{ color: 'brand.300', textDecoration: 'none' }}
                transition='color 0.2s'
              >
                View Source →
              </Link>
            )}
          </Flex>
        </Box>
      )}
    </Flex>
  )
}

ProjectCard.defaultProps = {
  project: defaultProject,
}

export default ProjectCard
