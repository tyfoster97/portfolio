export default interface Project {
  name: string
  start: Date
  end?: Date
  imageUrl?: string
  description: string[]
  sourceUrl?: string
  demoUrl?: string
  skills: string[]
}

export const getDuration = (p: Project) => {
  const startStr = `${p.start.getUTCMonth() + 1}/${p.start.getUTCFullYear()} to\n`
  const endStr = p.end
    ? `${p.end.getUTCMonth() + 1}/${p.end.getUTCFullYear()}`
    : 'Present'
  return startStr + endStr
}
