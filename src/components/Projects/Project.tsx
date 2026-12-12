import React from 'react'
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
    <div className='flex flex-col rounded-xl border border-white/10 bg-white/5 p-6 hover:border-indigo-500/40 hover:bg-white/[0.07] transition-all duration-200 h-full'>
      {/* Header */}
      <div className='mb-4'>
        <h3 className='text-lg font-semibold text-white'>{name}</h3>
        <p className='text-sm text-slate-400 mt-1'>{getDuration(project)}</p>
      </div>

      {/* Image */}
      {imageUrl && (
        <img
          src={imageUrl}
          alt={`${name} screenshot`}
          className='rounded-lg mb-4 w-full object-cover'
        />
      )}

      {/* Description */}
      {description && description.length > 0 && (
        <ul className='space-y-1 mb-4 flex-1'>
          {description.map((line, i) => (
            <li key={i} className='text-sm text-slate-300 flex gap-2'>
              <span className='text-indigo-400 flex-shrink-0 mt-0.5'>›</span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className='flex flex-wrap gap-1.5 mb-4'>
          {skills.map((skill) => (
            <span
              key={skill}
              className='px-2 py-0.5 rounded-full text-xs font-medium bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
            >
              {skill}
            </span>
          ))}
        </div>
      )}

      {/* Links */}
      {(demoUrl || sourceUrl) && (
        <div className='flex gap-3 mt-auto pt-4 border-t border-white/10'>
          {demoUrl && (
            <a
              href={demoUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='text-sm text-indigo-400 hover:text-indigo-300 font-medium transition-colors duration-200'
            >
              View Demo →
            </a>
          )}
          {sourceUrl && (
            <a
              href={sourceUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='text-sm text-indigo-400 hover:text-indigo-300 font-medium transition-colors duration-200'
            >
              View Source →
            </a>
          )}
        </div>
      )}
    </div>
  )
}

ProjectCard.defaultProps = {
  project: defaultProject,
}

export default ProjectCard
