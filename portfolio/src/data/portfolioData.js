export const NAV_LINKS = ["About", "Skills", "Projects", "Certifications", "Contact"];

export const SKILLS = {
  Languages: ["C", "Python"],
  Cloud: ["AWS EC2", "S3", "Load Balancer", "IAM", "VPC", "Google Cloud Gen AI"],
  Tools: ["Visual Studio", "Git", "Jupyter", "Google Colab", "OpenCV", "Streamlit"],
  "Soft Skills": ["Communication", "Problem-solving", "Attention to Detail", "Teamwork"],
};

export const PROJECTS = [
  {
    title: "Groq-Based Medical Report Simplification",
    year: "2025–2026",
    tag: "Final Year Project",
    color: "#0f6e56",
    bg: "#e1f5ee",
    icon: "🩺",
    points: [
      "AI system using Groq API & LLAMA 3.1-8B-Instant with 92% clinical entity recognition accuracy",
      "Flask web app with EasyOCR and PyMuPDF for text extraction, NER, and abnormal value detection",
      "Groq's LPU for real-time inference with dual outputs for patients and healthcare professionals",
    ],
  },
  {
    title: "AWS Web App Deployment with Load Balancer",
    year: "Jul–Aug 2024",
    tag: "Self Project",
    color: "#185fa5",
    bg: "#e6f1fb",
    icon: "☁️",
    points: [
      "Deployed a Facebook-style web app on AWS EC2 using CodeDeploy and S3",
      "Integrated Elastic Load Balancer (ELB) for high availability across multiple EC2 instances",
    ],
  },
  {
    title: "Traffic Object Detection using YOLOv8",
    year: "2022",
    tag: "Self Guided",
    color: "#533ab7",
    bg: "#eeedfe",
    icon: "🎯",
    points: [
      "Real-time blood cell detection using YOLOv8 + OpenCV on Roboflow dataset",
      "Bounding box visualization with high detection accuracy",
    ],
  },
  {
    title: "Weather Chatbot",
    year: "2022",
    tag: "Self Guided",
    color: "#ba7517",
    bg: "#faeeda",
    icon: "🌦️",
    points: [
      "Built with Python and Streamlit using OpenWeatherMap API",
      "Real-time temperature and weather data querying",
    ],
  },
];

export const CERTS = [
  {
    name: "AWS Certified Cloud Practitioner",
    date: "May 18, 2026",
    id: "93aafb4399704e21ad8162d5d0a79a5b",
    color: "#ff9900",
    logo: "☁",
  },
  {
    name: "Google Cloud Generative AI",
    date: "Mar 20, 2026",
    id: "EXT-APSCHE-GENAI-81784",
    color: "#4285f4",
    logo: "✦",
  },
];

export const EDUCATION = [
  {
    degree: "B.Tech – Artificial Intelligence & Data Science",
    school: "Swarnandhra College of Engineering & Technology",
    year: "2022–2026",
    score: "CGPA: 8.6",
  },
  {
    degree: "Intermediate (MPC)",
    school: "Bhaskara College, Narasapur",
    year: "2020–2022",
    score: "81.00%",
  },
  {
    degree: "Secondary School Certificate",
    school: "Sri Chaitanya Techno School, Narasapur",
    year: "2019–2020",
    score: "CGPA: 10",
  },
];

export const CONTACT_ITEMS = [
  { icon: "✉", label: "Email", value: "gayathrisirigineedi@gmail.com", link: "mailto:gayathrisirigineedi@gmail.com" },
  { icon: "📞", label: "Phone", value: "+91 8919635576", link: "tel:+918919635576" },
  { icon: "🔗", label: "LinkedIn", value: "gayathri-sirigineedi", link: "https://www.linkedin.com/in/gayathri-sirigineedi" },
  { icon: "📍", label: "Location", value: "West Godavari, Andhra Pradesh" },
];

export const ACTIVITIES = [
  "Participated in Smart India Hackathon",
  "3-day Tech Camp by Edu Skills (2024)",
  "AWS Hands-on: EC2, S3, IAM, VPC, Load Balancer",
  "Key Courses: OOP (CS), Machine Learning (Data Science)",
];

export const STATS = [
  ["8.6", "CGPA"],
  ["4+", "Projects"],
  ["2", "Certifications"],
  ["2026", "Graduating"],
];
