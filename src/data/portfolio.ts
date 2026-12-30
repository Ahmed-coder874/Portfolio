export type NavItem = {
  label: string;
  href: string;
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export type RelatedLink = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  number: string;
  title: string;
  description: string;
  technologies: string[];
  href: string;
  hrefLabel: string;
  context?: string;
  highlights?: string[];
  related?: RelatedLink[];
  featured?: boolean;
};

export type Experience = {
  organization: string;
  role: string;
  period?: string;
  description: string;
};

export type Program = {
  title: string;
  issuer: string;
  kind: string;
};

export const profile = {
  name: "Sheik Ahmed",
  monogram: "SA",
  professionalHeadline:
    "Software Engineer | AI & Machine Learning Enthusiast | DevOps Learner",
  intro: "Hello, I'm",
  supportingHeadline: "I build software, explore AI, and automate things.",
  description:
    "I'm an Information Science Engineering student passionate about software development, artificial intelligence, machine learning and DevOps. I enjoy building practical projects, learning emerging technologies and solving engineering problems.",
  about: [
    "I'm an Information Science Engineering student at Atria Institute of Technology, focused on building reliable software and understanding the systems behind it.",
    "Most of my work sits at the intersection of software engineering, machine learning and DevOps. I've built CNN-based computer vision projects, data-driven machine learning models, and hands-on CI/CD and containerization setups through internship programs.",
    "I care about practical project development, clean fundamentals, and continuous learning — taking on unfamiliar problems, breaking them down, and validating what I build with tests and documentation.",
  ],
  location: "Bengaluru, Karnataka, India",
  availability: "Open to internship opportunities.",
  education: {
    institution: "Atria Institute of Technology",
    degree: "Information Science and Engineering",
  },
  linkedin: "https://www.linkedin.com/in/sheik-ahmed",
  github: "https://github.com/Ahmed-coder874",
  // Set your email address here to enable the mailto link in the contact section.
  email: null as string | null,
  // Replace public/resume.pdf with your own resume file.
  resumeUrl: "/resume.pdf",
};

export const navigation: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming",
    items: ["Java", "Python", "SQL", "JavaScript"],
  },
  {
    title: "AI & Machine Learning",
    items: ["TensorFlow", "Keras", "OpenCV", "NumPy", "Scikit-learn"],
  },
  {
    title: "DevOps & Cloud",
    items: ["Docker", "Jenkins", "Gradle", "AWS", "Git", "GitHub"],
  },
  {
    title: "Other",
    items: [
      "Data Structures and Algorithms",
      "Data Analytics",
      "Computer Vision",
      "Software Development",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "nightshift-sentinel",
    number: "01",
    title: "Nightshift Sentinel",
    description:
      "An autonomous multi-agent engineering maintenance platform that identifies technical debt, plans repairs, executes code changes, validates quality and prepares GitHub pull requests.",
    technologies: ["Node.js", "Omega", "Tirion", "SonarQube Cloud", "GitHub"],
    href: "https://github.com/Ahmed-coder874/nightshift-sentinel",
    hrefLabel: "View repository",
    context: "WeMakeDevs × Sonar × Future AGI Night Shift 2026 Hackathon",
    highlights: [
      "Multi-agent architecture: Scout, Architect, Engineer, Quality Guardian and Release Agent",
      "Quality-gated pull request creation via SonarQube Cloud validation",
      "Checkpoint-based recovery for unattended runs",
      "35/35 Engineer Agent tests passing",
    ],
    featured: true,
  },
  {
    id: "hand-gesture-recognition",
    number: "02",
    title: "Hand Gesture Recognition",
    description:
      "Deep learning-based hand gesture recognition system using CNN architecture, image preprocessing and classification.",
    technologies: ["Python", "TensorFlow", "Keras", "OpenCV", "NumPy"],
    href: "https://github.com/Ahmed-coder874/SCT_ML_04",
    hrefLabel: "View repository",
    context: "SkillCraft Technology · Machine Learning Internship",
  },
  {
    id: "jenkins-remoting",
    number: "03",
    title: "Jenkins Remoting",
    description:
      "Implemented Jenkins Controller-Agent architecture and distributed build execution.",
    technologies: ["Jenkins", "Java", "Git", "GitHub"],
    href: "https://github.com/Ahmed-coder874/codealpha_tasks/tree/main/CodeAlpha_JenkinsRemoting",
    hrefLabel: "View repository",
    context: "CodeAlpha · DevOps Internship",
  },
  {
    id: "docker-web-server",
    number: "04",
    title: "Docker Web Server",
    description:
      "Built and deployed a static website using Docker and Nginx.",
    technologies: ["Docker", "Nginx", "HTML", "CSS"],
    href: "https://github.com/Ahmed-coder874/codealpha_tasks/tree/main/CodeAlpha_DockerWebServer",
    hrefLabel: "View repository",
    context: "CodeAlpha · DevOps Internship",
  },
  {
    id: "java-gradle-application",
    number: "05",
    title: "Java Gradle Application",
    description:
      "Java application with Gradle build automation and automated unit testing.",
    technologies: ["Java", "Gradle", "JUnit"],
    href: "https://github.com/Ahmed-coder874/codealpha_tasks/tree/main/CodeAlpha_JavaGradle",
    hrefLabel: "View repository",
    context: "CodeAlpha · DevOps Internship",
  },
  {
    id: "machine-learning-projects",
    number: "06",
    title: "Machine Learning Projects",
    description:
      "A collection of practical machine learning assignments involving data preparation, model development and evaluation.",
    technologies: ["Python", "Scikit-learn", "NumPy", "Matplotlib"],
    href: "https://github.com/Ahmed-coder874?tab=repositories",
    hrefLabel: "Browse repositories",
    context: "SkillCraft Technology · Machine Learning Internship",
    related: [
      {
        label: "House Price Prediction",
        href: "https://github.com/Ahmed-coder874/SCT_ML_01",
      },
      {
        label: "Customer Segmentation",
        href: "https://github.com/Ahmed-coder874/SCT_ML_02",
      },
      {
        label: "Cat vs Dog Classification",
        href: "https://github.com/Ahmed-coder874/SCT_ML_03",
      },
    ],
  },
];

export const experiences: Experience[] = [
  {
    organization: "SkillCraft Technology",
    role: "Machine Learning Intern",
    description:
      "Completed four assigned tasks, including a hand gesture recognition project.",
  },
  {
    organization: "CodeAlpha",
    role: "DevOps Intern",
    description:
      "Projects included Docker Web Server, Java Gradle Application and Jenkins Remoting.",
  },
  {
    organization: "FlyRank AI",
    role: "Machine Learning Internship Program",
    period: "July 2026 cohort",
    description: "Selected for the Machine Learning Internship Program.",
  },
  {
    organization: "1Stop.ai",
    role: "Full Stack Web Development Program",
    period: "January–February 2025",
    description: "Completed the Full Stack Web Development Program.",
  },
];

export const programs: Program[] = [
  {
    title: "AWS Cloud Practitioner Essentials",
    issuer: "AWS",
    kind: "Course",
  },
  {
    title: "Quantitative Research Job Simulation",
    issuer: "JPMorgan Chase & Co.",
    kind: "Job Simulation",
  },
  {
    title: "Full Stack Web Development Program",
    issuer: "1Stop.ai",
    kind: "Program",
  },
];
