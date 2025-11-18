import { Project } from '@/types/project'

export const projects: Project[] = [
  {
    id: 'carbon-tracker',
    title: "Carbon Tracking System",
    description: "A comprehensive carbon footprint tracking system that helps individuals and organizations monitor and reduce their environmental impact.",
    longDescription: "Track and analyze carbon emissions across various activities and sources\n\nProvides detailed analytics and visualization of carbon footprint data\n\nBuilt with modern web technologies for seamless user experience\n\nHelps users make informed decisions to reduce their environmental impact",
    liveLink: "https://www.youtube.com/watch?v=hQ52qi1xw-Q",
    githubLink: "https://github.com/Eshaan-byte/Carbon-Tracker",
    video: 'carbon-tracker',
    image: '/thubnail_carbon.png',
    tweetUrl: "",
    tags: [
      "React",
      "Node.js",
      "TypeScript",
      "Environmental Tech",
      "Data Analytics"
    ],
  }
];

export const getProjectById = (id: string): Project | undefined => {
  return projects.find(project => project.id === id)
}
