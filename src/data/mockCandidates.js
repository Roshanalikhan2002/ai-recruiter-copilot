// Mock candidate data — replace with API response when backend is integrated
export const mockCandidates = [
  {
    id: "1",
    name: "Sarah Chen",
    matchScore: 94,
    skillMatch: 92,
    missingSkills: ["Kubernetes", "GraphQL"],
    experienceYears: 7,
    summary:
      "Senior full-stack engineer with strong React and Node.js expertise. Led two product launches at a Series B startup with measurable impact on user retention.",
    recommendation: "Strong Fit",
    matchedSkills: ["React", "TypeScript", "Node.js", "PostgreSQL", "AWS", "CI/CD", "Agile"],
    strengths: [
      "Deep React ecosystem knowledge with production-scale apps",
      "Strong system design and API architecture experience",
      "Proven leadership in cross-functional teams",
    ],
    concerns: [
      "Limited direct Kubernetes experience in production",
      "No recent GraphQL project in portfolio",
    ],
    interviewQuestions: [
      "Describe a complex React performance issue you diagnosed and fixed in production.",
      "How would you design a scalable API for a high-traffic hiring platform?",
      "Walk us through your approach to mentoring junior developers.",
      "Tell us about a time you had to push back on a product deadline — what happened?",
    ],
    suggestedNextStep: "Schedule technical interview with engineering lead within 48 hours.",
    resumeSummary:
      "Sarah Chen is a Senior Software Engineer with 7 years of experience building scalable web applications. Currently at NovaTech, she architects microservices and leads a team of 4 engineers. Previously at DataFlow Inc., she reduced page load times by 40%. MS in Computer Science from UC Berkeley.",
  },
  {
    id: "2",
    name: "Marcus Johnson",
    matchScore: 87,
    skillMatch: 85,
    missingSkills: ["TypeScript", "AWS"],
    experienceYears: 5,
    summary:
      "Versatile backend developer with solid Python and Django background. Strong problem-solver with experience in fintech and healthcare domains.",
    recommendation: "Good Fit",
    matchedSkills: ["Python", "Django", "PostgreSQL", "REST APIs", "Docker", "Redis"],
    strengths: [
      "Excellent backend architecture and database optimization skills",
      "Experience with regulated industries (HIPAA, PCI compliance)",
      "Strong communication and documentation habits",
    ],
    concerns: [
      "Primarily Python-focused — limited frontend depth",
      "AWS experience is basic (EC2, S3 only)",
    ],
    interviewQuestions: [
      "How do you approach database schema design for a multi-tenant application?",
      "Describe your experience with compliance requirements in healthcare or fintech.",
      "What's your strategy for migrating a monolith to microservices?",
    ],
    suggestedNextStep: "Proceed to phone screen — assess TypeScript willingness and AWS learning plan.",
    resumeSummary:
      "Marcus Johnson is a Backend Developer with 5 years of experience specializing in Python and Django. At HealthBridge, he built patient data APIs serving 200K+ users. Strong focus on security, testing, and clean code practices.",
  },
  {
    id: "3",
    name: "Priya Sharma",
    matchScore: 78,
    skillMatch: 74,
    missingSkills: ["Node.js", "PostgreSQL", "CI/CD"],
    experienceYears: 4,
    summary:
      "Frontend-focused developer with excellent UI/UX sensibility. Strong in React and modern CSS, transitioning toward full-stack roles.",
    recommendation: "Good Fit",
    matchedSkills: ["React", "JavaScript", "CSS/Tailwind", "Figma", "Git", "Jest"],
    strengths: [
      "Outstanding UI craftsmanship and attention to detail",
      "Strong design system and component library experience",
      "Fast learner with recent full-stack coursework",
    ],
    concerns: [
      "Limited backend production experience",
      "No CI/CD pipeline ownership on resume",
    ],
    interviewQuestions: [
      "Show us a component library you built — what decisions drove the architecture?",
      "How do you balance design fidelity with development velocity?",
      "Describe your most recent full-stack side project and tech choices.",
    ],
    suggestedNextStep: "Consider for frontend-heavy role or junior full-stack track with mentorship.",
    resumeSummary:
      "Priya Sharma is a Frontend Developer with 4 years at Creative Labs, where she led the redesign of a SaaS dashboard used by 50K users. Recently completed a full-stack bootcamp covering Node.js and databases.",
  },
  {
    id: "4",
    name: "James O'Brien",
    matchScore: 62,
    skillMatch: 58,
    missingSkills: ["React", "TypeScript", "AWS", "Docker", "CI/CD"],
    experienceYears: 8,
    summary:
      "Experienced Java enterprise developer with deep Spring Boot knowledge. Career pivot toward modern web stack — may need ramp-up time.",
    recommendation: "Needs Review",
    matchedSkills: ["Java", "Spring Boot", "SQL", "Microservices", "Agile", "Team Lead"],
    strengths: [
      "Extensive enterprise architecture experience",
      "Strong leadership and stakeholder management",
      "Solid understanding of distributed systems",
    ],
    concerns: [
      "No React or TypeScript in recent roles",
      "Stack mismatch may require 3–6 month onboarding",
      "Salary expectations likely above band for skill transfer risk",
    ],
    interviewQuestions: [
      "What motivated your transition from Java enterprise to modern web development?",
      "How have you been upskilling in React and cloud technologies?",
      "Describe a large-scale migration project you led.",
    ],
    suggestedNextStep: "Hold for pipeline review — consider only if senior leadership role is open.",
    resumeSummary:
      "James O'Brien is a Senior Java Developer with 8 years at GlobalCorp, leading teams of 6+ engineers on banking platforms. Recently completed React and AWS certifications. Seeking transition to product-focused startup environment.",
  },
  {
    id: "5",
    name: "Elena Rodriguez",
    matchScore: 91,
    skillMatch: 89,
    missingSkills: ["Redis"],
    experienceYears: 6,
    summary:
      "Full-stack engineer with startup DNA. Built and shipped three products from zero to production. Strong React, Node, and cloud skills.",
    recommendation: "Strong Fit",
    matchedSkills: [
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "AWS",
      "Docker",
      "GraphQL",
      "Terraform",
    ],
    strengths: [
      "End-to-end product ownership from ideation to deployment",
      "Strong DevOps and infrastructure-as-code skills",
      "Thrives in fast-paced, ambiguous environments",
    ],
    concerns: ["No Redis caching layer experience mentioned", "Average tenure of 18 months per role"],
    interviewQuestions: [
      "Tell us about a product you built from scratch — what were the key technical decisions?",
      "How do you handle technical debt when shipping fast at a startup?",
      "Describe your experience with GraphQL schema design and performance.",
    ],
    suggestedNextStep: "Fast-track to onsite — strong culture and skill alignment.",
    resumeSummary:
      "Elena Rodriguez is a Full-Stack Engineer with 6 years across three startups. Co-founded TaskFlow (acquired 2023). Expert in React, Node.js, and AWS serverless. Passionate about developer experience and automated testing.",
  },
  {
    id: "6",
    name: "David Kim",
    matchScore: 71,
    skillMatch: 68,
    missingSkills: ["TypeScript", "GraphQL", "Terraform"],
    experienceYears: 3,
    summary:
      "Junior-to-mid developer with solid fundamentals and eagerness to grow. Good cultural fit indicators from side projects and open-source contributions.",
    recommendation: "Needs Review",
    matchedSkills: ["React", "JavaScript", "Node.js", "MongoDB", "Git", "Jest"],
    strengths: [
      "Active open-source contributor (500+ GitHub stars on personal project)",
      "Strong fundamentals and clean code practices",
      "Excellent learning velocity demonstrated through certifications",
    ],
    concerns: [
      "Limited production experience at scale",
      "Missing several preferred stack technologies",
      "May need significant mentorship investment",
    ],
    interviewQuestions: [
      "Walk us through your most popular open-source project — architecture and tradeoffs.",
      "How do you stay current with rapidly evolving frontend tooling?",
      "Describe a challenging bug you solved recently and your debugging process.",
    ],
    suggestedNextStep: "Consider for associate-level opening if budget allows for mentorship.",
    resumeSummary:
      "David Kim is a Software Developer with 3 years at WebStart Agency, building client websites and internal tools. Maintains a popular React component library on GitHub. AWS Certified Developer Associate.",
  },
];

export const trustBadges = [
  { label: "Resume Matching", icon: "FileSearch" },
  { label: "Skill Gap Analysis", icon: "BarChart3" },
  { label: "Interview Questions", icon: "MessageSquare" },
  { label: "Bias-Safe Mode", icon: "Shield" },
];

export const dashboardStats = {
  totalScreenings: 24,
  candidatesReviewed: 186,
  strongFits: 42,
  avgMatchScore: 78,
  timeSavedHours: 47,
};

export const reportsSummary = {
  totalResumes: 186,
  strongFits: 42,
  avgMatchScore: 78,
  timeSaved: "47 hrs",
};
