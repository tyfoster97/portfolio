import React from 'react'
import { Heading, SimpleGrid } from '@chakra-ui/react'
import { PageWrapper } from '../utils'
import PROJECTS from './data'
import ProjectCard from './Project'

const Projects = () => {
  return (
    <PageWrapper>
      <>
        <Heading size='3xl' color='white' mb={10}>
          {PROJECTS.name}
        </Heading>
        <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} gap={6}>
          {PROJECTS.items &&
            PROJECTS.items.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
        </SimpleGrid>
      </>
    </PageWrapper>
  )
}

export default Projects
