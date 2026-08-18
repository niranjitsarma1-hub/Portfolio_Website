const portfolioData = {
  profile: {
    name: "Niranjit Ranjan Sarma",
    title: "B.E in Data Science",
    subtitle: "Building intelligent web applications",
    bio: "I’m a passionate Data Science Engineering graduate (BE, 2026) from Impact College of Engineering and Applied Sciences, Bangalore, with a strong curiosity for learning and exploring new things. I enjoy developing new skills, taking on challenges, and finding creative ways to solve problems. I’m adaptable, comfortable working with different people, and always willing to step outside my comfort zone to learn something new. I believe that continuous learning, teamwork, and a positive mindset are the key to personal and professional growth. Every project I work on is an opportunity to learn, improve, and turn ideas into something meaningful.",
    email: "niranjitsarma1@gmail.com",
    phone: "+91 8014018369",
    location: "Bangalore",
    website: "niranjitsarma1.com",
    github: "https://github.com/niranjitsarma1-hub",
    linkedin: "https://linkedin.com/in/niranjit-sarma"
  },
  skills: [
    { id: 1, name: "Python", category: "Programming", description: "Python programming with practical project experience", proficiency_label: "Core Skill", icon_name: "code-2" },
    { id: 2, name: "HTML", category: "Frontend", description: "Creating structured and semantic web pages", proficiency_label: "Core Skill", icon_name: "file-code" },
    { id: 3, name: "CSS", category: "Frontend", description: "Designing responsive and visually appealing layouts", proficiency_label: "Core Skill", icon_name: "paintbrush" },
    { id: 4, name: "JavaScript", category: "Frontend", description: "Adding interactivity and dynamic behavior to web apps", proficiency_label: "Core Skill", icon_name: "braces" },
    { id: 6, name: "MySQL", category: "Database", description: "Relational database design, queries, and management", proficiency_label: "Core Skill", icon_name: "database" }
  ],
  experience: [{
    id: 1,
    company: "Dhee Coding Lab",
    position: "Intern",
    program: "Python Full Stack with Gen AI",
    year: "2026",
    responsibilities: [
      "Developed responsive web interfaces using HTML, CSS and JavaScript.",
      "Collaborated with team members to solve real-time issues along with improved communication skills.",
      "Improved debugging and analytical skills through project-based learning.",
      "Managed tasks effectively under strict deadlines."
    ]
  }],
  projects: [
    {
      id: 1,
      title: "Food Recognition and Calorie Estimation Website",
      year: "2026",
      description: "A web application that recognizes food items from images and estimates calories, combining React.js frontend with Machine Learning models for intelligent food analysis.",
      problem: "Manual calorie tracking is tedious and error-prone. Users need an intelligent way to estimate nutritional content from food images.",
      solution: "Built a web application that uses image recognition ML models to identify food items and estimate their caloric content based on portion sizes and serving units.",
      features: ["Food image recognition", "Calorie estimation", "Portion-size consideration", "Serving-unit consideration", "Responsive interface"],
      technologies: ["React.js", "Machine Learning", "Image Recognition"],
      github_url: "#",
      live_url: "#",
      is_featured: true
    },
    {
      id: 2,
      title: "Car Rental Reservation System",
      year: "2025",
      description: "A full-stack car rental reservation system featuring comprehensive database management, user authentication, and a responsive interface for managing vehicles, customers, and bookings.",
      problem: "Car rental businesses need an efficient system to manage their fleet, customers, and reservations with proper access controls.",
      solution: "Designed and implemented a relational database-driven system with role-based access control, search and filtering capabilities, and booking history management.",
      features: ["Car management", "Customer management", "Reservation management", "Search & Filtering", "Booking history", "Authentication", "Role-based access", "Responsive UI"],
      technologies: ["Python", "MySQL", "HTML", "CSS", "JavaScript"],
      github_url: "#",
      live_url: "#",
      is_featured: false
    }
  ],
  certifications: [
    { id: 1, name: "Python Full Stack with Gen AI", organization: "Dhee Coding Lab", year: "2026" },
    { id: 3, name: "Tableau for Beginners", organization: "Data Science Foundation / Great Learning", year: "2024" },
    { id: 4, name: "Python Programming with Application Projects & Solutions", organization: "INDOSKILLS", year: "2023" }
  ],
  education: [
    { id: 1, degree: "Bachelor of Engineering in Data Science", institution: "Impact College of Engineering and Applied Sciences", location: "Bangalore, Karnataka", grade: "7.3", grade_type: "CGPA", year_of_passing: "2026" },
    { id: 2, degree: "Higher Secondary", institution: "Bir Bikram Institutions", location: "Dharmanagar, Tripura", grade: "68%", grade_type: "Percentage", year_of_passing: "2022" }
  ]
};

export default portfolioData;
