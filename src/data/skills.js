import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaPhp, FaJava,
  FaNodeJs, FaGitAlt, FaGithub, FaFigma,
} from 'react-icons/fa'
import { SiTailwindcss, SiBootstrap, SiMysql, SiPostman } from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'

export const skillCategories = [
  {
    name: 'Frontend',
    skills: [
      { name: 'HTML', icon: FaHtml5, level: 95 },
      { name: 'CSS', icon: FaCss3Alt, level: 90 },
      { name: 'JavaScript', icon: FaJs, level: 88 },
      { name: 'React', icon: FaReact, level: 85 },
      { name: 'Tailwind CSS', icon: SiTailwindcss, level: 90 },
      { name: 'Bootstrap', icon: SiBootstrap, level: 20 },
    ],
  },
  {
    name: 'Backend',
    skills: [
      { name: 'PHP', icon: FaPhp, level: 68 },
      { name: 'Java', icon: FaJava, level: 52 },
      { name: 'Node.js', icon: FaNodeJs, level: 60 },
    ],
  },
  {
    name: 'Database',
    skills: [
      { name: 'MySQL', icon: SiMysql, level: 30 },
    ],
  },
  {
    name: 'Tools',
    skills: [
      { name: 'Git', icon: FaGitAlt, level: 85 },
      { name: 'GitHub', icon: FaGithub, level: 88 },
      { name: 'VS Code', icon: VscVscode, level: 92 },
      { name: 'Figma', icon: FaFigma, level: 70 },
      { name: 'Postman', icon: SiPostman, level: 25 },
    ],
  },
]
