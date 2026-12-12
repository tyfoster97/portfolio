import React from 'react'
import { PageWrapper } from '../utils'
import PROJECTS from './data'
import ProjectCard from './Project'

const Projects = () => {
  return (
    <PageWrapper>
      <>
        <h1 className='text-4xl font-bold text-white mb-10'>{PROJECTS.name}</h1>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
          {PROJECTS.items &&
            PROJECTS.items.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
        </div>
      </>
    </PageWrapper>
  )
}

export default Projects
