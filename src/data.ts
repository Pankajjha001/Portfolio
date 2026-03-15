import promptEngImg from './assets/certificates/prompt-engineering.png';
import cloudComputingImg from './assets/certificates/cloud-computing.png';
import hardwareOsImg from './assets/certificates/hardware-os.png';
import networkingImg from './assets/certificates/networking.png';

export const userData = {
  name: "Chandan Kumar",
  profileImage: '',  // Uses the default imported profile.png in Hero.tsx
  title: "Full Stack Web Developer",
  email: "kumarchandan73759@gmail.com",
  phone: "+91 9142662039",
  socials: {
    github: "https://github.com/repos",
    linkedin: "https://www.linkedin.com/in/chandan-kumar12323221/",
  },
  about: "I am an adaptable and problem-solving Full Stack Web Developer with a passion for creating modern, responsive, and robust web applications. With a strong foundation in both frontend and backend technologies, I specialize in building user-friendly and highly functional digital solutions.",
  skills: {
    frontend: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
    backend: ["PHP", "Laravel", "Node", "MySQL"],
    languages: ["C++", "Python", "Java"],
    tools: ["Git", "GitHub", "VS Code", "Google Colab", "Netlify", "Vercel", "WordPress"]
  },
  projects: [
    {
      title: "EventHub",
      description: "A fully responsive multi-page event hosting platform featuring modern UI components, animations, seamless navigation, and secure user authentication including signup, login, and SQL injection prevention using PDO.",
      tech: ["HTML", "CSS (Tailwind)", "JavaScript", "PHP", "MySQL"],
      link: null,
      github: "https://github.com/chandan18171/Event-Management",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=60"
    },
    {
      title: "Hospital Patient Record Management",
      description: "A lightweight, fully responsive patient management system allowing users to add, search, view, and delete patient records in real time with dynamic data handling using JavaScript arrays.",
      tech: ["HTML", "CSS", "JavaScript"],
      link: null,
      github: "https://github.com/chandan18171/HOSPITAL-MANAGEMENT-SYSTEM",
      image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&auto=format&fit=crop&q=60"
    },
    {
      title: "CPU Scheduling Simulator",
      description: "Interactive CPU scheduling simulator supporting algorithms like FCFS, SJF, SRTF, Priority, and Round Robin. Features real-time Gantt chart visualization and process statistics.",
      tech: ["HTML", "CSS", "JavaScript", "Chart.js"],
      link: null,
      github: "https://github.com/chandan18171/CPU-SCHEDULING-SIMULATOR",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=60"
    }
  ],
  education: [
    {
      degree: "Bachelor of Technology (CSE)",
      institution: "Lovely Professional University, Phagwara, Punjab",
      duration: "Aug 2023 - Present",
      details: "CGPA: 6.83"
    },
    {
      degree: "Intermediate",
      institution: "Green Valley International School, Samastipur, Bihar",
      duration: "May 2022",
      details: "Percentage: 74%"
    },
    {
      degree: "Matriculation",
      institution: "A.S. Patna Central School, Patna, Bihar",
      duration: "May 2020",
      details: "Percentage: 81%"
    }
  ],
  certificates: [
    { name: "Prompt Engineering: ChatGPT, Generative AI", issuer: "INFOSYS", date: "Sep 2025", file: "/certificates/Chatgpt_GenerativeAI&LLM.pdf", image: promptEngImg },
    { name: "Cloud Computing-IIT Kharagpur", issuer: "NPTEL", date: "May 2025", file: "/certificates/Cloud Computing_NPTEL.pdf", image: cloudComputingImg },
    { name: "Introduction to Hardware and Operating Systems", issuer: "IBM", date: "May 2024", file: "/certificates/Hardware_OS.pdf", image: hardwareOsImg },
    { name: "The Bits and Bytes of Computer Networking", issuer: "Google", date: "Mar 2023", file: "/certificates/BITS_BYTES.pdf", image: networkingImg }
  ],
  resume: {
    pdf: '/resume/cv.png',
    image: '/resume/cv.png',
  },
  training: [
    {
      course: "Advanced Data Structures and Algorithms",
      institution: "Lovely Professional University (Skill Development)",
      duration: "July 2025",
      details: "Mastered foundational and advanced Data Structures. Applied core algorithmic techniques to solve problems and optimize code."
    }
  ]
};
