import List from '../../utils/List'
import Project from '../../utils/Project'

const RUNNER_AGENTS: Project = {
  name: 'Self-Hosted GitHub Actions Runner Platform',
  start: new Date(2022, 0),
  description: [
    'Migrated CI/CD runner infrastructure from Azure DevOps to self-hosted GitHub Actions runners',
    'Built custom Docker-based runner images for UBI and Ubuntu with automated latest-version resolution',
    'Configured proxy settings and startup for deployment across a multi-repo org pipeline',
  ],
  skills: ['Docker', 'GitHub Actions', 'Azure DevOps', 'CI/CD', 'Shell'],
  sourceUrl: 'https://github.com/espresso-software/runner-agents',
}

const KUBERNETES_CLUSTER: Project = {
  name: 'Homelab Kubernetes Platform',
  start: new Date(2023, 0),
  description: [
    'Provisioned and operated a self-hosted Kubernetes cluster using Ansible roles and Helm',
    'Implemented MetalLB for bare-metal load balancing',
    'Added descheduler role for workload memory balancing across nodes',
  ],
  skills: ['Kubernetes', 'Helm', 'Ansible', 'Infrastructure as Code', 'MetalLB'],
  sourceUrl: 'https://github.com/espresso-software/homelab-cluster-setup',
}

const DOCKER_SWARM: Project = {
  name: 'Homelab Docker Swarm Cluster',
  start: new Date(2022, 0),
  end: new Date(2023, 11),
  description: [
    'Operated a self-hosted Docker Swarm cluster as the homelab compute platform',
    'Migrated workloads from Docker Swarm to Kubernetes in 2023',
  ],
  skills: ['Docker', 'Docker Swarm', 'Linux', 'Self-hosting'],
}

const HOMELAB_ANSIBLE: Project = {
  name: 'Homelab Ansible Automation',
  start: new Date(2022, 0),
  description: [
    'Ansible automation for full homelab server lifecycle management',
    'Automated Docker provisioning, proxy configuration, networking, and filesystem expansion',
    'Managed multiple host groups with shared and host-specific variable structures',
  ],
  skills: ['Ansible', 'Linux', 'Docker', 'Networking'],
  sourceUrl: 'https://github.com/espresso-software/homelab-ansible',
}

const GITHUB_ACTIONS_LIB: Project = {
  name: 'Custom GitHub Actions Library',
  start: new Date(2022, 0),
  description: [
    'Built a shared GitHub Actions library for Docker image publishing and Ansible playbook execution',
    'Actions are reused across the org to standardize CI/CD workflows',
  ],
  skills: ['GitHub Actions', 'Docker', 'Ansible', 'DevOps'],
  sourceUrl: 'https://github.com/espresso-software/actions',
}

const PORTFOLIO: Project = {
  name: 'Portfolio Site',
  start: new Date(2021, 4),
  description: [
    'Full-stack portfolio rebuilt with React 18, Vite, and Chakra UI',
    'Azure Static Web Apps hosting with Azure Functions backend and Cosmos DB',
    'Includes CodeQL scanning, Key Vault secret management, and nonprod/prod DB separation',
  ],
  skills: ['React', 'TypeScript', 'Azure', 'Chakra UI', 'Azure Functions', 'CI/CD'],
}

const MESSENGER: Project = {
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
}

const HR_APP: Project = {
  name: 'Employee Evaluation Survey',
  start: new Date(2019, 9),
  end: new Date(2020, 3),
  description: [
    'Designed and implemented the back-end',
    'Implemented continuous integration pipeline',
    'Implemented unit tests',
  ],
  skills: ['MongoDB', 'Mongoose', 'React', 'Travis CI', 'TypeScript', 'Test-Driven Development'],
}

const PROJECTS: List<Project> = {
  name: 'Projects',
  items: [
    RUNNER_AGENTS,
    KUBERNETES_CLUSTER,
    DOCKER_SWARM,
    HOMELAB_ANSIBLE,
    GITHUB_ACTIONS_LIB,
    PORTFOLIO,
    MESSENGER,
    HR_APP,
  ],
}

export default PROJECTS
