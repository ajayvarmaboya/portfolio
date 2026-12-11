/**
 * PORTFOLIO DATA CONFIGURATION
 * 
 * Edit this single file to update your projects, skills, contact links,
 * and social profiles in the future without touching any UI code.
 */

export const portfolioData = {
  personal: {
    name: "Boya Ajay Varma",
    shortName: "Ajay",
    role: "Backend & AI Engineer | Open-Source Contributor",
    headline: "Building AI-native applications, reliable backends, and agentic workflows with human-in-the-loop safeguards.",
    subheadline: "Computer Science (AI & ML) graduate building full-stack AI applications with LangGraph, Groq, FastAPI, React and TypeScript, alongside document-grounded RAG and Java/Spring Boot systems.",
    location: "Bengaluru, India",
    openToRelocate: true,
    email: "ajayvarmaboya@gmail.com",
    phone: "+91 9010413027",
    isOpenToWork: true,
    
    // Social & Professional Profiles
    github: "https://github.com/ajayvarmaboya",
    leetcode: "https://leetcode.com/u/ajayvarmab/",
    neetcodeSubmissions: "https://github.com/ajayvarmaboya/neetcode-submissions",
    
    // LINKEDIN STATUS:
    // Once your LinkedIn account is restored by support, simply replace `null` with your profile URL:
    // e.g., linkedin: "https://www.linkedin.com/in/ajayvarmaboya",
    linkedin: "https://www.linkedin.com/in/ajay-b-a099b2447/",

    // Profile photo: Defaults to your live GitHub avatar.
    // If you wish to use a local photo, put photo.jpg inside public/ and change this to "/photo.jpg"
    avatarUrl: "https://github.com/ajayvarmaboya.png",
    initials: "AV"
  },

  // Tech banner items (replaces client logos from Figma design)
  techStackMarquee: [
    { name: "Java 17/21", category: "Language" },
    { name: "Python", category: "Language" },
    { name: "FastAPI", category: "Backend" },
    { name: "LangGraph / RAG", category: "AI / GenAI" },
    { name: "Groq", category: "LLM Integration" },
    { name: "React", category: "Frontend" },
    { name: "TypeScript", category: "Language" },
    { name: "SQLite", category: "Database" },
    { name: "Pytest", category: "Testing" },
    { name: "PostgreSQL", category: "Database" },
    { name: "Docker", category: "DevOps" },
    { name: "Spring Boot", category: "Backend" },
    { name: "Pinecone", category: "Vector DB" },
    { name: "REST APIs", category: "Architecture" }
  ],

  // Core Competency Cards
  competencies: [
    {
      id: "genai",
      title: "Agentic AI & RAG",
      description: "LangGraph multi-round tool orchestration, Groq LLM integration, SQLite-backed conversation checkpoints, and document-grounded RAG pipelines.",
      icon: "Sparkles",
      highlights: ["LangGraph StateGraph", "LLM Tool Calling", "Conversation Memory", "Groq SDK", "Pinecone & FAISS", "Sentence Transformers", "Automated Evals"]
    },
    {
      id: "backend",
      title: "Backend & API Design",
      description: "FastAPI and Java/Spring Boot services, validated REST APIs, explicit service boundaries, and OAuth 2.0 workflows.",
      icon: "Terminal",
      highlights: ["FastAPI & Uvicorn", "Pydantic", "Spring Boot 3", "Layered Architecture", "OAuth 2.0 Workflows"]
    },
    {
      id: "database",
      title: "Data & Storage Systems",
      description: "Relational modeling with PostgreSQL, MySQL and SQLite, transactional inventory changes, JDBC connection handling and indexed storage.",
      icon: "Database",
      highlights: ["PostgreSQL & MySQL", "SQLite", "Transactions", "JDBC & Connection Pools", "Vector Embeddings", "Relational Modeling"]
    },
    {
      id: "frontend",
      title: "Full-Stack AI Interfaces",
      description: "React and TypeScript shopping workspaces integrating REST APIs, interactive catalogue filters, cart state, agent traces and approval workflows.",
      icon: "Code2",
      highlights: ["React", "TypeScript", "Vite", "Fetch API", "Responsive UI", "API Integration"]
    },
    {
      id: "reliability",
      title: "AI Reliability & Testing",
      description: "Human-in-the-loop checkout, read-only agent tools, expiring quotes, idempotency, concurrency checks, and bounded rate-limit recovery.",
      icon: "ShieldCheck",
      highlights: ["Human Approval", "Idempotency", "Optimistic Concurrency", "Provider Retries", "Pytest", "Node.js Tests"]
    },
    {
      id: "devops",
      title: "DevOps & Open-Source",
      description: "Docker containerization, Compose multi-service setups, CI/CD pipelines, and contributing PRs to open-source agentic applications.",
      icon: "Boxes",
      highlights: ["Docker & Compose", "Open-Source PRs", "Git Collaboration", "Linux Systems"]
    }
  ],

  // Featured Hero Projects (Curated for recruiters)
  featuredProjects: [
    {
      id: "agentic-commerce-ai",
      title: "AgenticCommerce AI — AI-Native Commerce Platform",
      category: "Full-Stack / Agentic AI",
      badge: "224 automated tests reported",
      badgeColor: "emerald",
      description: "Built a full-stack AI shopping assistant for natural-language product discovery, inventory-aware recommendations, product comparison and budget optimization. LangGraph orchestrates validated read-only commerce tools, while a separate FastAPI checkout service requires explicit human approval for simulated orders.",
      tech: ["Python", "FastAPI", "LangGraph", "Groq SDK", "Pydantic", "SQLite", "React", "TypeScript", "Vite", "Pytest", "Node.js"],
      github: "https://github.com/ajayvarmaboya/AgenticCommerce-AI",
      liveDemo: null,
      highlights: [
        "Multi-round LangGraph agent with eight validated commerce tools and persistent conversation checkpoints",
        "Responsive React/TypeScript workspace for catalogue, comparison, cart, orders, audit history and execution traces",
        "Human-approved simulated checkout with expiring quotes, idempotent confirmation, concurrency checks and transactional inventory updates",
        "Bounded rate-limit retries, structured API errors and recovery after failed cart writes",
        "Project reports 224 automated and 41 manual acceptance tests passing locally; no real payments or public deployment"
      ]
    },
    {
      id: "legixo-rag",
      title: "Legixo RAG — Document-Grounded GenAI Application",
      category: "GenAI / Agentic RAG",
      badge: "12/12 Evals Passed",
      badgeColor: "emerald",
      description: "Orchestrated a question-answering pipeline using LangGraph StateGraph with conditional routing for relevance filtering, source reporting, and hallucination reduction. Integrated Pinecone vector database with Sentence Transformers for semantic chunk retrieval and exposed via high-throughput FastAPI endpoints.",
      tech: ["Python", "FastAPI", "LangGraph", "Pinecone", "Groq LLM", "Sentence Transformers", "Pydantic"],
      github: "https://github.com/ajayvarmaboya",
      liveDemo: null, // Add URL if hosted
      highlights: [
        "StateGraph with conditional routing between relevance filtering & source citation",
        "Ingests Markdown documents with custom chunking and semantic vector embeddings",
        "FastAPI /ask endpoint backed by strict Pydantic request/response schema validation"
      ]
    },
    {
      id: "leetcode-sync",
      title: "LeetCode GitHub Sync — Extension & Spring Boot Service",
      category: "Backend & Extension",
      badge: "Manifest V3",
      badgeColor: "blue",
      description: "Engineered an automated browser extension workflow detecting accepted LeetCode submissions and committing structured solutions to GitHub via REST API. Implemented GitHub OAuth token exchange through a Spring Boot microservice, Monaco editor extraction, and wrong-answer duplicate prevention.",
      tech: ["Java", "Spring Boot", "JavaScript", "Manifest V3", "GitHub REST API", "OAuth 2.0"],
      github: "https://github.com/ajayvarmaboya",
      liveDemo: null,
      highlights: [
        "Secure GitHub OAuth token exchange handled via Spring Boot backend service",
        "Extracts source code, language, and problem metadata directly from Monaco editor",
        "UTF-8-safe Base64 encoding with wrong-answer protection & sync error logging"
      ]
    },
    {
      id: "jobprep-os",
      title: "JobPrep OS & StockFlow Backend",
      category: "Backend & Distributed Systems",
      badge: "Docker Compose",
      badgeColor: "purple",
      description: "Designed relational database schemas and indexed PostgreSQL tables for tracking interview preparation and order/inventory workflows. Built with layered Spring Boot 3 architecture, containerized with Docker Compose, and backed by comprehensive database migrations.",
      tech: ["Java 17", "Spring Boot 3", "PostgreSQL", "Docker Compose", "Maven", "REST APIs"],
      github: "https://github.com/ajayvarmaboya",
      liveDemo: null,
      highlights: [
        "Multi-container setup using Docker Compose for app and PostgreSQL persistence",
        "Layered service-DAO pattern with explicit entity validation and custom exceptions",
        "Relational schemas optimized for tracking DSA, system design, and job applications"
      ]
    },
    {
      id: "openwork-contribution",
      title: "OpenWork — Open-Source Agentic AI Contribution",
      category: "Open Source",
      badge: "Active Contributor",
      badgeColor: "amber",
      description: "Contributing to an open-source desktop application that powers guided agentic workflows. Involved in Docker container execution, testing, and Git collaboration workflows following standard open-source contribution guidelines.",
      tech: ["Open Source", "Docker", "Git/GitHub", "Agentic AI", "Linux"],
      github: "https://github.com/ajayvarmaboya",
      liveDemo: null,
      highlights: [
        "Collaborated on PR reviews, issue triage, and testing in containerized environments",
        "Hands-on Docker orchestration for local desktop agent execution workflows"
      ]
    }
  ],

  // Secondary Project Archive (viewable in an expandable section or modal)
  archivedProjects: [
    {
      title: "Student Management System (Console CRUD)",
      tech: ["Java 21", "JDBC", "PostgreSQL", "DAO Pattern"],
      description: "Built a console CRUD application using raw JDBC and PostgreSQL without ORMs. Implemented presentation, service, and DAO layers with constructor dependency injection and PreparedStatement safety."
    },
    {
      title: "GitHub User Explorer",
      tech: ["React", "Vite", "JavaScript", "GitHub API", "CSS"],
      description: "Interactive profile search web application featuring 500 ms debounced API querying (reducing unnecessary network requests by ~40%), loading skeletons, and theme switching."
    },
    {
      title: "Customer Churn Prediction",
      tech: ["Python", "Pandas", "NumPy", "scikit-learn"],
      description: "End-to-end classification pipeline for telecom churn analysis with missing value imputation, standard scaling, logistic regression modeling, and comprehensive F1/recall evaluations."
    },
    {
      title: "Activity Tracker",
      tech: ["React", "Vite", "Hooks", "Event Listeners"],
      description: "Idle-time tracking web application utilizing mouse/keyboard event listeners, cleanup effects, and derived state calculation."
    }
  ],

  // Education & Credentials
  education: {
    degree: "Bachelor of Technology, Computer Science (AI & ML)",
    college: "Sri Venkateswara Engineering College",
    location: "Tirupati, India",
    year: "2025 Graduate",
    cgpa: "8.2 / 10",
    honors: "NPTEL Certified — Fundamentals of Cloud, Edge, IoT & ML (Top 5% National Rank)"
  }
};
