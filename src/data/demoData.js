/**
 * Portfolio demo dataset — AI/ML, full-stack, and backend candidate profiles.
 * Used by "Load Demo Data" for LinkedIn/Upwork showcases.
 */

export const demoJobDescription = `Senior AI/ML Engineer

About the Role:
We're building an intelligent hiring platform and need a Senior AI/ML Engineer to lead NLP features, RAG pipelines, and production ML systems.

Requirements:
- 5+ years of software engineering experience
- Strong Python, FastAPI, and React/TypeScript skills
- Hands-on NLP, LLM, RAG, and LangChain experience
- Machine Learning and Deep Learning (PyTorch or TensorFlow)
- PostgreSQL, Docker, AWS, CI/CD, REST API design
- Experience shipping ML features to production

Nice to Have:
- LangGraph, vector databases, MLOps
- Kubernetes, microservices architecture
- Open-source contributions in AI/ML space`;

export const demoResumeFiles = [
  { id: "demo-resume-1", name: "Amira_Hassan_Resume.pdf", size: 248000, type: "application/pdf" },
  { id: "demo-resume-2", name: "Sarah_Chen_Resume.pdf", size: 312000, type: "application/pdf" },
  { id: "demo-resume-3", name: "Marcus_Johnson_CV.docx", size: 189000, type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" },
  { id: "demo-resume-4", name: "Elena_Rodriguez_Resume.pdf", size: 276000, type: "application/pdf" },
  { id: "demo-resume-5", name: "David_Kim_Resume.pdf", size: 198000, type: "application/pdf" },
];

export const demoCandidates = [
  {
    id: "demo-1",
    name: "Dr. Amira Hassan",
    matchScore: 93,
    skillMatch: 91,
    missingSkills: ["Kubernetes"],
    experienceYears: 8,
    experienceEstimate: "8+ years",
    summary:
      "PhD-level NLP specialist with production LLM and RAG experience. Strong Fit for leading AI features on the hiring platform.",
    recommendation: "Strong Fit",
    matchedSkills: ["Python", "FastAPI", "NLP", "LLM", "RAG", "LangChain", "PyTorch", "PostgreSQL", "Docker", "AWS"],
    strengths: [
      "Published NLP research and 4 years deploying LLM pipelines in production",
      "Built RAG systems serving 500K+ queries/month with sub-200ms latency",
      "Strong FastAPI and Python backend architecture skills",
    ],
    concerns: ["Limited Kubernetes experience mentioned in recent roles"],
    interviewQuestions: [
      "Walk us through a RAG pipeline you designed — chunking, embedding, and retrieval tradeoffs.",
      "How do you evaluate LLM output quality in a production hiring product?",
      "Describe your experience fine-tuning or prompt-engineering models for domain-specific tasks.",
      "How would you architect a bias-safe resume screening system?",
      "Tell us about a time an ML model degraded in production and how you diagnosed it.",
    ],
    suggestedNextStep: "Fast-track to onsite — exceptional AI/ML alignment with role requirements.",
    resumeSummary:
      "Dr. Amira Hassan holds a PhD in Computational Linguistics and has 8 years of industry experience. Currently ML Lead at CogniHire, she architected the company's RAG-based candidate matching engine. Expert in Python, PyTorch, LangChain, and FastAPI.",
    sourceFileName: "Amira_Hassan_Resume.pdf",
  },
  {
    id: "demo-2",
    name: "Sarah Chen",
    matchScore: 89,
    skillMatch: 87,
    missingSkills: ["LangChain", "PyTorch"],
    experienceYears: 7,
    experienceEstimate: "7 years",
    summary:
      "Senior full-stack engineer with React, Node.js, and Python experience. Strong Fit with minor gaps in specialized ML tooling.",
    recommendation: "Strong Fit",
    matchedSkills: ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL", "Docker", "AWS", "REST API", "CI/CD"],
    strengths: [
      "Led AI-assisted features integration using OpenAI APIs at Series B startup",
      "Deep React and FastAPI full-stack expertise",
      "Strong system design and cross-functional leadership",
    ],
    concerns: [
      "No direct LangChain or PyTorch production experience",
      "ML depth is integration-focused rather than model development",
    ],
    interviewQuestions: [
      "Describe how you integrated AI/LLM features into a production web application.",
      "How would you design a scalable FastAPI backend for resume parsing and ranking?",
      "Walk us through your React performance optimization approach for data-heavy dashboards.",
      "What's your experience with vector search or semantic matching?",
      "How do you balance shipping speed with ML feature reliability?",
    ],
    suggestedNextStep: "Schedule technical interview with engineering lead within 48 hours.",
    resumeSummary:
      "Sarah Chen is a Senior Software Engineer with 7 years building scalable web applications. At NovaTech she led AI copilot features and microservices architecture. MS Computer Science, UC Berkeley.",
    sourceFileName: "Sarah_Chen_Resume.pdf",
  },
  {
    id: "demo-3",
    name: "Elena Rodriguez",
    matchScore: 86,
    skillMatch: 84,
    missingSkills: ["LangChain", "NLP"],
    experienceYears: 6,
    experienceEstimate: "6 years",
    summary:
      "Full-stack startup engineer with strong cloud and API skills. Good Fit — excellent delivery track record with moderate AI specialization.",
    recommendation: "Good Fit",
    matchedSkills: ["Python", "React", "TypeScript", "Node.js", "PostgreSQL", "Docker", "AWS", "REST API", "CI/CD"],
    strengths: [
      "End-to-end product ownership across three startups",
      "Strong DevOps and AWS serverless deployment experience",
      "Thrives in fast-paced, ambiguous environments",
    ],
    concerns: [
      "Limited dedicated NLP/LLM project experience",
      "No LangChain mentioned on resume",
    ],
    interviewQuestions: [
      "Tell us about a product you built from scratch — key technical decisions.",
      "How would you approach adding semantic search to an existing hiring platform?",
      "Describe your experience with Docker and CI/CD in a startup context.",
      "How do you handle technical debt when shipping ML-adjacent features quickly?",
      "What interests you about building AI-powered recruiting tools?",
    ],
    suggestedNextStep: "Proceed to phone screen — validate AI learning appetite and backend depth.",
    resumeSummary:
      "Elena Rodriguez is a Full-Stack Engineer with 6 years across three startups. Co-founded TaskFlow (acquired 2023). Expert in React, Python, and AWS serverless.",
    sourceFileName: "Elena_Rodriguez_Resume.pdf",
  },
  {
    id: "demo-4",
    name: "Marcus Johnson",
    matchScore: 81,
    skillMatch: 79,
    missingSkills: ["React", "LangChain", "RAG"],
    experienceYears: 5,
    experienceEstimate: "5 years",
    summary:
      "Solid Python backend developer with FastAPI and ML fundamentals. Good Fit for backend-heavy AI infrastructure role.",
    recommendation: "Good Fit",
    matchedSkills: ["Python", "FastAPI", "PostgreSQL", "Docker", "REST API", "Machine Learning", "Pandas", "Scikit-learn"],
    strengths: [
      "Excellent FastAPI and PostgreSQL backend architecture",
      "Built data pipelines for ML feature stores in fintech",
      "Strong testing, documentation, and compliance habits",
    ],
    concerns: [
      "Limited React/frontend experience",
      "No production LLM or RAG implementation on resume",
    ],
    interviewQuestions: [
      "How do you design FastAPI services for ML inference workloads?",
      "Describe your experience with data pipelines feeding ML models.",
      "What's your approach to API versioning and backward compatibility?",
      "How familiar are you with vector databases and embedding storage?",
      "Tell us about a regulated-industry project and compliance constraints you navigated.",
    ],
    suggestedNextStep: "Phone screen focused on backend architecture and ML infrastructure interest.",
    resumeSummary:
      "Marcus Johnson is a Backend Developer with 5 years specializing in Python and FastAPI. At HealthBridge he built patient data APIs and ML feature pipelines serving 200K+ users.",
    sourceFileName: "Marcus_Johnson_CV.docx",
  },
  {
    id: "demo-5",
    name: "David Kim",
    matchScore: 67,
    skillMatch: 63,
    missingSkills: ["LangChain", "RAG", "FastAPI", "AWS", "Deep Learning"],
    experienceYears: 3,
    experienceEstimate: "3 years",
    summary:
      "Junior ML engineer with strong fundamentals and open-source presence. Needs Review — promising but requires mentorship for senior AI role.",
    recommendation: "Needs Review",
    matchedSkills: ["Python", "React", "Machine Learning", "PyTorch", "Git", "REST API"],
    strengths: [
      "Active ML open-source contributor with 500+ GitHub stars",
      "Solid PyTorch fundamentals and Kaggle competition experience",
      "Excellent learning velocity and clean code practices",
    ],
    concerns: [
      "Only 3 years experience vs 5+ required",
      "No production LLM, RAG, or FastAPI experience",
      "Would need significant mentorship investment",
    ],
    interviewQuestions: [
      "Walk us through your most popular open-source ML project.",
      "How have you been learning LLM and RAG technologies?",
      "Describe a challenging model training or debugging session.",
      "What draws you to applied NLP in the hiring domain?",
      "Where do you see your AI/ML skills in 12 months?",
    ],
    suggestedNextStep: "Consider for associate ML engineer track if senior pipeline is thin.",
    resumeSummary:
      "David Kim is a Software Developer with 3 years at WebStart Agency plus personal ML projects. Maintains a popular PyTorch tutorial repo. AWS Certified Developer Associate.",
    sourceFileName: "David_Kim_Resume.pdf",
  },
];

/** Pre-built screening history entry for demo dashboard/reports */
export function buildDemoScreeningHistory(candidates) {
  const avgMatchScore = Math.round(
    candidates.reduce((s, c) => s + c.matchScore, 0) / candidates.length,
  );
  return [
    {
      id: "demo-screening-current",
      jobTitle: "Senior AI/ML Engineer",
      resumeCount: 5,
      candidates,
      analyzedAt: new Date().toISOString(),
      avgMatchScore,
      strongFits: candidates.filter((c) => c.recommendation === "Strong Fit").length,
      source: "demo",
    },
    {
      id: "demo-screening-past-1",
      jobTitle: "Full-Stack Developer (React + Node.js)",
      resumeCount: 12,
      candidates: [],
      analyzedAt: new Date(Date.now() - 7 * 86400000).toISOString(),
      avgMatchScore: 74,
      strongFits: 3,
      source: "api",
    },
    {
      id: "demo-screening-past-2",
      jobTitle: "Backend Engineer (Python/FastAPI)",
      resumeCount: 8,
      candidates: [],
      analyzedAt: new Date(Date.now() - 14 * 86400000).toISOString(),
      avgMatchScore: 79,
      strongFits: 2,
      source: "api",
    },
  ];
}
