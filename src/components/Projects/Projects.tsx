import React from 'react'
import { Heading, SimpleGrid } from '@chakra-ui/react'
import { PageWrapper } from '../utils'
import { useEntries } from '../../utils/portfolioData'
import ProjectCard from './Project'

const Projects = () => {
  const { entries, status } = useEntries('projects')
  return (
    <PageWrapper>
      <>
        <Heading size='3xl' color='white' mb={10}>
          Projects
        </Heading>
        {status && <p role='status'>{status}</p>}
        {!status && !entries.length && <p>No entries yet.</p>}
        <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} gap={6}>
          {entries.map((project) => (
              <ProjectCard key={project._id} project={{ ...project, start: new Date(project.start!),
                end: project.end ? new Date(project.end) : undefined,
                description: project.description || [], skills: project.skills || [] }} />
            ))}
        </SimpleGrid>
      </>
    </PageWrapper>
  )
}

export default Projects
