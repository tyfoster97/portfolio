/**
 * One-time seed script: populates MongoDB with portfolio data from the frontend.
 * Usage: MONGODB_URI=<uri> node api/scripts/seed.js
 */
const mongoose = require('mongoose')
const Project = require('../src/models/Project')
const About = require('../src/models/About')

const PROJECTS = [
  {
    name: 'Self-Hosted GitHub Actions Runner Platform',
    start: new Date(2022, 0),
    description: [
      'Migrated CI/CD runner infrastructure from Azure DevOps to self-hosted GitHub Actions runners',
      'Built custom Docker-based runner images for UBI and Ubuntu with automated latest-version resolution',
      'Configured proxy settings and startup for deployment across a multi-repo org pipeline',
    ],
    skills: ['Docker', 'GitHub Actions', 'Azure DevOps', 'CI/CD', 'Shell'],
    sourceUrl: 'https://github.com/espresso-software/runner-agents',
  },
  {
    name: 'Homelab Kubernetes Platform',
    start: new Date(2023, 0),
    description: [
      'Provisioned and operated a self-hosted Kubernetes cluster using Ansible roles and Helm',
      'Implemented MetalLB for bare-metal load balancing',
      'Added descheduler role for workload memory balancing across nodes',
    ],
    skills: ['Kubernetes', 'Helm', 'Ansible', 'Infrastructure as Code', 'MetalLB'],
    sourceUrl: 'https://github.com/espresso-software/homelab-cluster-setup',
  },
  {
    name: 'Homelab Docker Swarm Cluster',
    start: new Date(2022, 0),
    end: new Date(2023, 11),
    description: [
      'Operated a self-hosted Docker Swarm cluster as the homelab compute platform',
      'Migrated workloads from Docker Swarm to Kubernetes in 2023',
    ],
    skills: ['Docker', 'Docker Swarm', 'Linux', 'Self-hosting'],
  },
  {
    name: 'Homelab Ansible Automation',
    start: new Date(2022, 0),
    description: [
      'Ansible automation for full homelab server lifecycle management',
      'Automated Docker provisioning, proxy configuration, networking, and filesystem expansion',
      'Managed multiple host groups with shared and host-specific variable structures',
    ],
    skills: ['Ansible', 'Linux', 'Docker', 'Networking'],
    sourceUrl: 'https://github.com/espresso-software/homelab-ansible',
  },
  {
    name: 'Custom GitHub Actions Library',
    start: new Date(2022, 0),
    description: [
      'Built a shared GitHub Actions library for Docker image publishing and Ansible playbook execution',
      'Actions are reused across the org to standardize CI/CD workflows',
    ],
    skills: ['GitHub Actions', 'Docker', 'Ansible', 'DevOps'],
    sourceUrl: 'https://github.com/espresso-software/actions',
  },
  {
    name: 'Portfolio Site',
    start: new Date(2021, 4),
    description: [
      'Full-stack portfolio rebuilt with React 18, Vite, and Chakra UI',
      'Azure Static Web Apps hosting with Azure Functions backend and Cosmos DB',
      'Includes CodeQL scanning, Key Vault secret management, and nonprod/prod DB separation',
    ],
    skills: ['React', 'TypeScript', 'Azure', 'Chakra UI', 'Azure Functions', 'CI/CD'],
  },
  {
    name: 'Messenger Clone',
    start: new Date(2021, 7),
    end: new Date(2021, 10),
    description: [
      'Fixed bug where messages did not properly send',
      'Implemented read receipts',
      'Redesigned database schema for group messages',
      'Implemented unit tests',
    ],
    skills: ['PostgreSQL', 'React', 'Redux', 'Jest', 'Circle CI'],
    sourceUrl: 'https://github.com/tyfoster97/messenger',
  },
  {
    name: 'Employee Evaluation Survey',
    start: new Date(2019, 9),
    end: new Date(2020, 3),
    description: [
      'Designed and implemented the back-end',
      'Implemented continuous integration pipeline',
      'Implemented unit tests',
    ],
    skills: ['MongoDB', 'Mongoose', 'React', 'Travis CI', 'TypeScript', 'Test-Driven Development'],
  },
]

const ABOUT_CATEGORIES = [
  {
    category: 'coffee-enthusiast',
    name: 'Coffee Enthusiast',
    items: [
      'Flat White is my favorite drink',
      'Transitioned from Chai Lattes to Black Coffee over 4 years',
      'I make my own Cold Brew during the Summer',
    ],
  },
  {
    category: 'avid-gamer',
    name: 'Avid Gamer',
    items: [
      'Warlock main in Destiny 2',
      'Support main in Overwatch',
      'Personal Minecraft Server',
      'Bi-weekly Amoung Us',
      'Civilization franchinse enthusiast',
      "Assassin's Creed franchise player",
      'Pokemon Trainer',
    ],
  },
  {
    category: 'social-media-influencer',
    name: 'Social Media Influencer',
    items: [
      '15.3k followers on current TikTok account',
      '20.1k followers on retired TikTok account',
      'Occasional Twitch streamer',
    ],
  },
  {
    category: '2-5-lingual',
    name: '2.5 lingual',
    items: ['English (native)', 'French (fluent)', 'Spanish (beginner)'],
  },
  {
    category: 'programming-languages',
    name: 'Programming Languages',
    items: [
      'Bash',
      'C/C++',
      'CSS/SCSS',
      'HTML',
      'Java/Groovy',
      'JavaScript/TypeScript',
      'LaTeX',
      'MongoDB',
      'Powershell',
      'Python',
      'SQL/MySQL/PostgreSQL',
    ],
  },
  {
    category: 'software-frameworks',
    name: 'Software Frameworks',
    items: [
      'Angular',
      'Express',
      'Git',
      'Jest',
      'JSON',
      'JUnit',
      'Mongoose',
      'Node.js',
      'React',
      'Redux',
      'REST',
    ],
  },
  {
    category: 'software',
    name: 'Software',
    items: [
      'Ansible',
      'Astah UML',
      'Chef',
      'Circle CI',
      'Docker',
      'Helm',
      'Jenkins',
      'Kubernetes',
      'Microsoft Azure',
      'Microsoft Office',
      'SolidWorks',
      'Travis CI',
      'Visual Studio Code',
    ],
  },
  {
    category: 'professional-skills',
    name: 'Professional Skills',
    items: [
      'Agile Development',
      'CI/CD',
      'Customer Service',
      'Employee Training',
      'Remote Work',
      'Teaching',
      'Test-Driven Development',
      'Unified Modeling Language',
    ],
  },
]

async function seed() {
  const uri = process.env.MONGODB_URI
  if (!uri) {
    console.error('MONGODB_URI environment variable is not set')
    process.exit(1)
  }

  console.log('Connecting to MongoDB...')
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 })

  console.log('Clearing existing data...')
  await Project.deleteMany({})
  await About.deleteMany({})

  console.log('Inserting projects...')
  await Project.insertMany(PROJECTS)
  console.log(`Inserted ${PROJECTS.length} projects.`)

  console.log('Inserting about categories...')
  await About.insertMany(ABOUT_CATEGORIES)
  console.log(`Inserted ${ABOUT_CATEGORIES.length} about categories.`)

  await mongoose.disconnect()
  console.log('Done.')
}

seed().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
