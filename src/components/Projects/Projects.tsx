import React from 'react'

// TODO: redesign - was MUI Grid/Typography + makeStyles

import { PageWrapper } from '../utils'
import PROJECTS from './data'
import ProjectCard from './Project'

const Projects = () => {
  return (
    <PageWrapper>
      <div style={{ maxWidth: '600px', textAlign: 'center' }}>
        <h2>{PROJECTS.name}</h2>
        {PROJECTS.items &&
          PROJECTS.items.map((project) => {
            return (
              <ProjectCard key={`project-${project.name}`} project={project} />
            )
          })}
      </div>
    </PageWrapper>
  )
}

export default Projects
