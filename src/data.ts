import promptEngImg from './assets/certificates/prompt-engineering.png';
import cloudComputingImg from './assets/certificates/cloud-computing.png';
import hardwareOsImg from './assets/certificates/hardware-os.png';
import itineraryImg from './img/Personal-Itninaries.webp';

export const userData = {
  name: "Pankaj Kumar",
  profileImage: '',  // Uses the default imported profile.png in Hero.tsx
  title: "Full Stack Developer",
  email: "pankajjha362390@gmail.com",
  phone: "+91 9508510927",
  socials: {
    github: "https://github.com/Pankajjha001",
    linkedin: "https://www.linkedin.com/in/pankajkumarjha001/",
  },
  about: "I am a skilled Full Stack Developer with expertise in C++, Python, Java, and JavaScript. I specialize in building interactive web applications using HTML, CSS, Tailwind, NodeJS, and React. With a strong foundation in databases like MongoDB and MySQL, and tools like GitHub, VS Code, and Postman, I excel in analytical problem-solving, team collaboration, and effective time management.",
  skills: {
    languages: ["C++", "Python", "C", "Java", "JavaScript"],
    frameworks: ["HTML", "CSS", "Tailwind", "NodeJS", "React"],
    tools: ["MongoDB", "GitHub", "VS Code", "Linux", "MySQL", "Postman"],
    softSkills: ["Analytical Problem Solving", "Team Collaboration", "Adaptability", "Effective Time Management"]
  },
  projects: [
    {
      title: "Bidhub – Online Bidding Platform",
      description: "Developed Bidhub – an interactive Online Auction & Bidding Platform using HTML, CSS, and JavaScript, enabling users to list items and place competitive bids dynamically. Implemented real-time bid update logic using JavaScript DOM manipulation and event handling to ensure each new bid exceeds the current highest bid. Formulated a responsive and user-friendly interface with structural layouts and validation mechanisms to enhance usability and maintain fair bidding flow.",
      tech: ["HTML", "CSS", "JavaScript"],
      link: null,
      github: "https://github.com/Pankajjha001/Bidhub",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=60"
    },
    {
      title: "AI Smart Itinerary Planner",
      description: "Designed and implemented an AI-powered travel itinerary planner that generates personalized, day-wise travel plans based on user preferences, budget, trip duration, and destination inputs using the OpenAI API. Incorporated real-time external APIs (weather, maps, and places) to provide optimized routes, estimated travel times, nearby attractions, and cost-efficient recommendations. Integrated intelligent ranking and scheduling logic to prioritize attractions based on distance, timing, and user interests, improving itinerary relevance and overall user experience.",
      tech: ["HTML", "CSS", "JavaScript", "PHP", "OpenAI API"],
      link: null,
      github: "https://github.com/Pankajjha001/AI-Smart-Itinerary-Planner",
      image: itineraryImg
    }
  ],
  education: [
    {
      degree: "Bachelor of Technology",
      institution: "Lovely Professional University, Phagwara, Punjab",
      duration: "Aug 2023 – Present",
      details: "Computer Science and Engineering; CGPA: 7.17"
    },
    {
      degree: "Intermediate",
      institution: "Dev Narayan Yadav College, Madhubani, Bihar",
      duration: "Apr 2020 – Mar 2022",
      details: "Percentage: 84.20"
    },
    {
      degree: "Matriculation",
      institution: "Jawahar Navodaya Vidyalaya, Madhubani, Bihar",
      duration: "Apr 2019 – Mar 2020",
      details: "Percentage: 88.60"
    }
  ],
  certificates: [
    { name: "ChatGPT-4 | Prompt Engineering Certification", issuer: "Infosys", date: "Sep 2025", file: "/certificates/ChatGPT-4_Prompt_Engineering.pdf", image: promptEngImg },
    { name: "Cloud Computing", issuer: "NPTEL", date: "Apr 2025", file: "/certificates/Cloud_Computing_NPTEL.pdf", image: cloudComputingImg },
    { name: "Introduction to Hardware and Operating Systems", issuer: "IBM", date: "Oct 2024", file: "/certificates/Hardware_OS_IBM.pdf", image: hardwareOsImg }
  ],
  resume: {
    pdf: '/resume/cv.png',
    image: '/resume/cv.png',
  },
  training: [
    {
      course: "Fundamentals of Data Structures Using C++",
      institution: "Lovely Professional University",
      duration: "Jun 2025 – Jul 2025",
      details: "Built a menu-driven Student Marks Analyzer in C++ to manage, analyze, and process academic performance data efficiently. Utilized core data structure and algorithm concepts including Bubble Sort (ascending/descending), Linear Search, and Binary Search with proper validation logic. Applied algorithmic thinking to ensure correct sorting preconditions for binary search and maintained clean, structured code using functions."
    }
  ],
  achievements: [
    {
      title: "Code - A - Haunt Hackathon",
      details: "Achieved 3rd Runner-up position in a Competitive Hackathon Event at Coding Blocks LPU, Nov 2024."
    },
    {
      title: "Analytics Event LPU",
      details: "Participated and Ranked 4th, Apr 2024."
    },
    {
      title: "Coding Platforms",
      details: "250+ questions solved on various coding platforms like LeetCode."
    }
  ]
};
