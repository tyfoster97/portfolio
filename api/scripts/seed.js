/**
 * One-time seed script: populates MongoDB with portfolio data from the frontend.
 * Usage: MONGODB_URI=<uri> node api/scripts/seed.js
 */
const mongoose = require('mongoose')
const Project = require('../src/models/Project')
const About = require('../src/models/About')

const PROJECTS = [
  {
    name: 'Portfolio site',
    start: new Date(2021, 4),
    description: [
      'Initial implementation in Angular and TypeScript',
      'Migrated to React using Material UI for base components',
      'Hosted using Azure Static Web Apps',
    ],
    skills: [
      'Git',
      'Jest',
      'Microsoft Azure',
      'React',
      'Test-Driven Development',
      'Travis CI',
      'TypeScript',
    ],
  },
  {
    name: 'Messenger clone',
    start: new Date(2021, 7),
    end: new Date(2021, 10),
    description: [
      'Fixed bug where messages did not properly send',
      'Implemented read receipts',
      'Redesigned database for group messages',
      'Implemented unit tests',
    ],
    skills: [
      'Circle CI',
      'Git',
      'JavaScript',
      'Jest',
      'PostgreSQL',
      'React',
      'Redux',
      'REST',
      'Test-Driven Development',
    ],
    sourceUrl: 'https://github.com/tyfoster97/green-apple',
  },
  {
    name: 'Discord Server Admin Chat Bot',
    start: new Date(2021, 2),
    description: [
      'Implemented service to log error messages to a Discord Server',
      'Implemented features to simulate rolling die and flipping coins',
    ],
    skills: [
      'Git',
      'Jest',
      'Linux',
      'Travis CI',
      'TypeScript',
      'Test-Driven Development',
    ],
    sourceUrl: 'https://github.com/tyfoster97/_mombot',
  },
  {
    name: 'Employee Evaluation Survey',
    start: new Date(2019, 9),
    end: new Date(2020, 3),
    description: [
      'Designed and implemented back-end',
      'Implemented continous integration service',
      'Implemented unit tests',
    ],
    skills: [
      'Astah UML',
      'Git',
      'JavaScript',
      'Jest',
      'MongoDB',
      'Mongoose',
      'React',
      'Travis CI',
      'TypeScript',
      'Test-Driven Development',
      'Unified Modeling Language',
    ],
  },
  {
    name: 'Embedded C IoT Device',
    start: new Date(2020, 10),
    end: new Date(2020, 11),
    description: [
      'Configured sensor to blink LED at different rates depending on the temperature range',
      'Implemented software to modify EEPROM data with REST API calls',
    ],
    skills: ['ATmega328p', 'C', 'C++', 'Git', 'REST'],
    sourceUrl: 'https://github.com/tyfoster97/embedded-c-iot-device',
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
