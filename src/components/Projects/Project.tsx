import React from 'react'

// TODO: redesign - was MUI Button/Grid/Typography + makeStyles

import Project, { getDuration } from '../../utils/Project'
import SiteAccordion from '../utils/Accordion/Accordion'

const defaultProject: Project = {
  name: 'Project',
  start: new Date(),
  description: ['the default project'],
  sourceUrl: 'https://github.com/tyfoster97',
  skills: ['typing', 'Git'],
}

type DetailsProps = {
  name: string
  demoUrl?: string
  description: string[]
  imageUrl?: string
  skills: string[]
  sourceUrl?: string
}

type SummaryProps = {
  name: string
  duration: string
}

type Props = {
  project: Project
}

const ProjectSummary = ({ name, duration }: SummaryProps) => {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
      <span style={{ fontWeight: 'bold' }}>{name}</span>
      <span>{duration}</span>
    </div>
  )
}

const ProjectDetails = (props: DetailsProps) => {
  const { name, demoUrl, description, imageUrl, skills, sourceUrl } = props

  return (
    <div style={{ textAlign: 'left' }}>
      {imageUrl && (
        <div style={{ marginTop: '1rem' }}>
          <img src={imageUrl} alt='software demo screenshot' />
        </div>
      )}
      {description && (
        <div style={{ marginTop: '1rem' }}>
          <div style={{ fontWeight: 'bold' }}>Description</div>
          {description.map((line, i) => (
            <div key={`${name}-desc-${i}`} style={{ marginLeft: '0.5rem' }}>
              {`- ${line}`}
            </div>
          ))}
        </div>
      )}
      {skills.length > 0 && (
        <div style={{ marginTop: '1rem' }}>
          <div style={{ fontWeight: 'bold' }}>Skills</div>
          <div style={{ display: 'flex', flexWrap: 'wrap' }}>
            {skills.map((skill) => (
              <span key={`${name}-skill-${skill}`} style={{ margin: '0.25rem' }}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
      {(demoUrl || sourceUrl) && (
        <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
          {demoUrl && (
            <a href={demoUrl} target='_blank' rel='noopener noreferrer'>
              View Demo
            </a>
          )}
          {sourceUrl && (
            <a href={sourceUrl} target='_blank' rel='noopener noreferrer'>
              View Source
            </a>
          )}
        </div>
      )}
    </div>
  )
}

const ProjectCard = ({ project }: Props) => {
  return (
    <SiteAccordion
      summary={
        <ProjectSummary name={project.name} duration={getDuration(project)} />
      }
      details={
        <ProjectDetails
          name={project.name}
          description={project.description}
          skills={project.skills}
          sourceUrl={project.sourceUrl}
          demoUrl={project.demoUrl}
        />
      }
    />
  )
}

ProjectCard.defaultProps = {
  project: defaultProject,
}

export default ProjectCard
