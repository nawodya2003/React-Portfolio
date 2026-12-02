import portfolioImg from '../assets/portfolio.png'
import factoryImg from '../assets/factory.png'
import hospitalImg from '../assets/hospital.png'
import studentImg from '../assets/student.png'
import videoImg from '../assets/video.png'
import fingerImg from '../assets/finger.png'

export const projects = [
  {
    title: 'Inventory Management System',
    category: 'Inventory & Sales',
    desc: 'Developed a web-based stock and sales management system featuring demand forecasting using machine learning.',
    tech: ['React', 'Node.js', 'MySQL', 'Machine Learning'],
    image: factoryImg,
    github: 'https://github.com/nawodya2003/MY_Northsea',
  },
  {
    title: 'n8n Ai Workflow Automation',
    category: 'Workflow Automation',
    desc: 'Automated digital content creation and social media publishing workflows using n8n and AI tools.',
    tech: ['n8n', 'AI Tools', 'Workflow Automation'],
    image: portfolioImg,
    github: 'https://github.com/nawodya2003',
  },
  {
    title: 'Video Compressor',
    category: 'Desktop Utility',
    desc: 'Built a desktop video compression utility using Python, FFmpeg, and PyInstaller.',
    tech: ['Python', 'FFmpeg', 'PyInstaller'],
    image: videoImg,
    github: 'https://github.com/nawodya2003/Video-Compressor',
  },
  {
    title: 'Student Management System Using PHP',
    category: 'Student Management',
    desc: 'Created a dynamic web application for managing student records using PHP and MySQL.',
    tech: ['PHP', 'MySQL', 'Web Application'],
    image: studentImg,
    github: 'https://github.com/nawodya2003/Students-Management-System',
  },
  {
    title: 'Finger Counting Application',
    category: 'Computer Vision',
    desc: 'Developed a real-time computer vision application for hand gesture recognition using Python, OpenCV, and MediaPipe.',
    tech: ['Python', 'OpenCV', 'MediaPipe'],
    image: fingerImg,
    github: 'https://github.com/nawodya2003/Finger-counting-application',
  },
  {
    title: 'Hospital Appointment System',
    category: 'Backend API',
    desc: 'A Java-based hospital management system for handling patient appointments and records efficiently.',
    tech: ['Java', 'MySQL', 'Spring Boot'],
    image: hospitalImg,
    github: 'https://github.com/nawodya2003/Hospital_Appointment_System',
  },
  {
    title: 'Real-Time Chat Application',
    category: 'Communication',
    desc: 'Full-stack chat app with account registration, real-time direct messages, online presence, persistent history, and a local assistant.',
    tech: ['React', 'Express', 'Socket.IO', 'SQLite'],
    art: 'chat',
    artLabel: 'CHAT',
    github: 'https://github.com/nawodya2003/Chating_web_app',
    visibility: 'Private repository',
  },
  {
    title: 'Secure Digital Wallet System',
    category: 'Finance',
    desc: 'Educational wallet prototype with account access, LKR balances, and simulated wallet-to-wallet transfers. Demo use only; no real funds.',
    tech: ['React', 'Node.js', 'Express', 'PostgreSQL'],
    art: 'wallet',
    artLabel: 'LKR',
    github: 'https://github.com/nawodya2003/Secure-Digital-Wallet-System',
  },
  {
    title: 'School Timetable Generator',
    category: 'Education',
    desc: 'PHP and MySQL web app for managing teachers, subjects, rooms, and generating school timetables.',
    tech: ['PHP', 'MySQL', 'JavaScript'],
    art: 'timetable',
    artLabel: 'SCHEDULE',
    github: 'https://github.com/nawodya2003/Time_table_genareter',
    visibility: 'Private repository',
  },
  {
    title: 'Auto Sinhala Caption Generator',
    category: 'AI & Media',
    desc: 'Transcribes Sinhala audio from uploaded videos with Whisper and FFmpeg, then generates SRT subtitle files.',
    tech: ['Python', 'Flask', 'Whisper', 'FFmpeg'],
    art: 'captions',
    artLabel: 'SUBTITLES',
    github: 'https://github.com/nawodya2003/Auto_Caption_Genarater',
    visibility: 'Private repository',
  },
]
