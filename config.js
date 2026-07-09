// Portfolio Configuration - Dhyey Donga Portfolio
const CONFIG = {
  profile: {
    name: "Dhyey Donga",
    username: "dhyeydonga",
    avatarUrl: "developer_avatar.png", // Professional local avatar placeholder
    bio: "Software Engineer with 3 years of experience designing scalable backend systems, cloud-native applications, REST APIs, and AI-powered enterprise solutions using Node.js, Python, AWS, React, and Angular.",
    location: "Ahmedabad, India",
    email: "dongadhyey1212@gmail.com",
    website: "https://dhyeydonga.dev",
    linkedin: "in/dhyeydonga",
    phone: "+91 9099307042",
    certification: "AWS Certified Cloud Practitioner (CLF-C02)",
    achievements: [
      { name: "3+ Years Experience", icon: "🚀", desc: "Enterprise Full Stack Development" },
      { name: "100+ REST APIs", icon: "🌐", desc: "Designed & Delivered" },
      { name: "AWS Certified", icon: "☁️", desc: "Cloud Practitioner (CLF-C02)" },
      { name: "AI & RAG", icon: "🤖", desc: "Qdrant, Ollama, LLM Integration" },
      { name: "5+ Enterprise Applications", icon: "⚙️", desc: "HRMS, IoT, AI & OTA Platforms" },
      { name: "Production Security", icon: "🔐", desc: "JWT, RBAC, Microservices & AWS" }
    ]
  },
  skills: {
    backend: ["Node.js", "Express.js", "Python", "REST APIs", "API Integration", "JWT Authentication", "RBAC", "Microservices", "Event-Driven Architecture"],
    frontend: ["Angular", "React.js", "HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript"],
    cloud: ["AWS Lambda", "Amazon API Gateway", "Amazon Cognito", "Amazon S3", "Amazon CloudWatch", "AWS IAM", "Amazon EventBridge", "Amazon SQS", "AWS IoT Core"],
    databases: ["MySQL", "MongoDB", "DynamoDB", "Qdrant (Vector Database)"],
    ai: ["Ollama", "Retrieval-Augmented Generation (RAG)", "Semantic Search", "Vector Databases", "LLM Integration"],
    devops: ["Docker", "Git", "Azure DevOps", "CI/CD Pipelines", "Postman", "VS Code", "Jira"]
  },
  projects: [
    {
      title: "Employee Payroll & Attendance System",
      subtitle: "Enterprise HRMS Application",
      company: "Petpooja",
      overview: "Enterprise HRMS platform for employee onboarding, attendance management, leave management, holiday management, announcements, geofencing, and workforce operations. Built scalable backend services to automate HR processes and improve operational efficiency.",
      metadata: {
        role: "Software Engineer",
        team: "13 Engineers",
        duration: "March 2026 – Present"
      },
      responsibilities: [
        "Developed scalable REST APIs using Node.js and Express.js",
        "Implemented secure authentication and authorization using JWT and Role-Based Access Control (RBAC)",
        "Developed end-to-end employee onboarding workflows with secure access provisioning",
        "Implemented GPS-based attendance tracking and geofencing validation",
        "Designed holiday management workflows to streamline scheduling policies",
        "Built AI-powered Video FAQ functionality using Qdrant and Retrieval-Augmented Generation (RAG)",
        "Integrated AWS services for secure backend operations and scalable cloud infrastructure",
        "Optimized database queries and backend performance"
      ],
      technologies: ["Node.js", "Express.js", "AWS", "MySQL", "DynamoDB", "JWT", "RBAC", "REST APIs", "Qdrant", "RAG"],
      businessImpact: "Improved workforce management, automated HR operations, enhanced employee self-service, and increased overall platform scalability."
    },
    {
      title: "AI-Powered Attendance & Chat Management System",
      subtitle: "Enterprise AI Workforce Solution",
      company: "Volansys (An ACL Digital Company)",
      overview: "Enterprise attendance and chat management platform integrating AI-powered conversations, semantic search, and intelligent document processing to improve employee engagement and knowledge accessibility.",
      metadata: {
        role: "Associate Software Engineer",
        team: "6 Engineers",
        duration: "October 2025 – February 2026"
      },
      responsibilities: [
        "Developed secure REST APIs using Node.js and Express.js",
        "Implemented JWT authentication and Role-Based Access Control (RBAC)",
        "Integrated Ollama-based Large Language Models (LLMs) for AI-powered conversations",
        "Automated RTF-to-JSON data extraction and processing workflows",
        "Designed embedding pipelines using Qdrant Vector Database",
        "Implemented semantic search for enterprise knowledge retrieval",
        "Built Retrieval-Augmented Generation (RAG) pipelines for contextual AI responses",
        "Improved backend performance for enterprise search operations"
      ],
      technologies: ["Node.js", "Python", "Express.js", "Ollama", "Qdrant", "RAG", "REST APIs", "JWT", "RBAC"],
      businessImpact: "Improved employee engagement, reduced manual information lookup, and enhanced enterprise knowledge accessibility."
    },
    {
      title: "Soda Dispenser System",
      subtitle: "Enterprise IoT Device Management Platform",
      company: "Volansys (An ACL Digital Company)",
      overview: "Cloud-based IoT platform for remote device configuration, telemetry monitoring, OTA firmware updates, and cloud-based device management.",
      metadata: {
        role: "Associate Software Engineer",
        team: "8 Engineers",
        duration: "February 2024 – September 2025"
      },
      responsibilities: [
        "Developed backend services for IoT device configuration and management",
        "Built secure OTA firmware deployment workflows",
        "Implemented real-time monitoring and telemetry collection for connected devices",
        "Enhanced system observability using CloudWatch dashboards",
        "Automated CI/CD pipelines using Azure DevOps and Docker",
        "Developed simulation services to validate device behavior before deployment"
      ],
      technologies: ["Node.js", "AWS IoT Core", "AWS Lambda", "Amazon CloudWatch", "Azure Functions","Docker", "Azure DevOps", "REST APIs"],
      businessImpact: "Enabled reliable remote device management, improved deployment reliability, and enhanced monitoring of distributed IoT devices."
    },
    {
      title: "AirFleet OTA Cloud Platform",
      subtitle: "Serverless Firmware Distribution Platform",
      company: "Volansys (An ACL Digital Company)",
      overview: "Cloud-native firmware distribution platform designed to securely manage firmware uploads, validation, serial tracking, and cloud-to-device software deployment using AWS serverless services.",
      metadata: {
        role: "Trainee Engineer",
        team: "5 Engineers",
        duration: "August 2023 – January 2024"
      },
      responsibilities: [
        "Developed REST APIs for firmware metadata management and serial tracking",
        "Migrated firmware distribution to a serverless architecture using AWS Lambda and Amazon S3",
        "Implemented CRC validation to ensure firmware integrity during secure cloud-to-device updates",
        "Built secure backend workflows for firmware deployment automation",
        "Improved firmware deployment reliability and cloud storage efficiency"
      ],
      technologies: ["AWS Lambda", "Amazon S3", "Amazon API Gateway", "Node.js", "REST APIs"],
      businessImpact: "Enhanced firmware delivery reliability, improved deployment security, and streamlined cloud-based firmware management."
    },
    {
      title: "Restaurant Management System",
      subtitle: "Full Stack Restaurant Management Application",
      company: "Internship Project",
      overview: "Full-stack restaurant management platform supporting order management, billing, transaction processing, and administrative operations for restaurant staff.",
      metadata: {
        role: "Software Engineering Intern",
        team: "4 Engineers",
        duration: "January 2023 – July 2023"
      },
      responsibilities: [
        "Developed backend APIs for order and transaction management",
        "Built order management workflows with server-side search and pagination",
        "Optimized database queries for faster dashboard performance",
        "Improved administrative dashboard responsiveness and usability",
        "Collaborated on frontend development using Angular"
      ],
      technologies: ["Angular", "Node.js", "Express.js", "MySQL", "REST APIs"],
      businessImpact: "Improved restaurant operations, enhanced administrative efficiency, and optimized order management workflows."
    }
  ],
  experience: [
    {
      role: "Software Engineer",
      company: "Petpooja",
      period: "March 2026 – Present",
      description: "Developing enterprise Employee Payroll & Attendance platforms. Architect onboarding workflows, GPS attendance geofencing, and advanced RAG video support integrations using Qdrant.",
      bullets: [
        "Developed 20+ REST APIs for centralized payroll and HRMS management.",
        "Reduced database query latency and API response time by 35% through query optimization and DynamoDB secondary indices.",
        "Implemented robust JWT & RBAC authentication middleware across all enterprise services.",
        "Built serverless AWS Lambda microservices for processing geolocation updates and message queuing."
      ],
      tags: ["Node.js", "Express.js", "Qdrant", "RAG", "LLMs", "DynamoDB", "RBAC"]
    },
    {
      role: "Associate Software Engineer",
      company: "Volansys (ACL Digital)",
      period: "October 2025 – February 2026",
      description: "Integrated AI attendance search systems, local Ollama models, and secure JWT REST endpoints. Developed RTF parsing pipelines and semantic knowledge retrieval graphs.",
      bullets: [
        "Integrated local LLM semantic models using Ollama, reducing API costs by 40%.",
        "Engineered real-time text parsing pipelines handling multi-format unstructured doc uploads.",
        "Secured gateway endpoints with robust token validation methods."
      ],
      tags: ["Node.js", "Express.js", "Ollama LLM", "Qdrant", "JWT Auth", "RBAC"]
    },
    {
      role: "Associate Software Engineer",
      company: "Volansys (ACL Digital)",
      period: "February 2024 – September 2025",
      description: "Built backend services for IoT device telemetry tracking and OTA updates. Established CloudWatch telemetry checks and Docker CI/CD pipelines in Azure DevOps.",
      bullets: [
        "Designed device telemetry pipelines handling over 10k messages per minute.",
        "Configured Docker containers and automated build pipelines in Azure DevOps, decreasing build times by 20%.",
        "Configured AWS CloudWatch monitoring dashboards for instant devops paging and telemetry tracking."
      ],
      tags: ["AWS IoT Core", "Docker", "Azure DevOps", "CloudWatch", "REST APIs", "OTA Update"]
    },
    {
      role: "Trainee Engineer",
      company: "Volansys (ACL Digital)",
      period: "August 2023 – January 2024",
      description: "Deployed serverless firmware distribution components to AWS Lambda and Amazon S3. Configured CRC validations for high-integrity delivery.",
      bullets: [
        "Deployed secure Over-The-Air (OTA) update delivery pipelines using serverless AWS Lambda and Amazon S3.",
        "Configured CRC (cyclic redundancy check) validation routines for high-integrity firmware delivery.",
        "Implemented API Gateway integrations with custom security/rate limiting policies."
      ],
      tags: ["AWS Lambda", "Amazon S3", "Python", "API Gateway"]
    },
    {
      role: "Software Engineering Intern",
      company: "Volansys (ACL Digital)",
      period: "January 2023 – July 2023",
      description: "Engineered restaurant administration POS application templates. Integrated billing systems, server pagination, and admin data tracking charts.",
      bullets: [
        "Collaborated in engineering a restaurant point-of-sale (POS) web app dashboard.",
        "Developed grid modules featuring custom server-side data pagination.",
        "Optimized product indexing search routines, decreasing page load delays by 15%."
      ],
      tags: ["Angular", "Node.js", "MySQL", "JavaScript"]
    }
  ],
  readme: `### Hey, I'm Dhyey Donga! 👋

I'm a Full Stack Software Engineer with **3+ years of experience** specializing in backend microservices, AWS cloud architecture, and building automated, AI-powered applications.

#### 🔧 Core Stack
* **Languages:** JavaScript (ES6+), TypeScript, Python
* **Backend & Security:** Node.js, Express.js, REST APIs, Microservices, Event-Driven Architecture, JWT Security, RBAC
* **AI & LLM:** Ollama, Retrieval-Augmented Generation (RAG), Semantic Search, Vector Search (Qdrant)
* **Cloud & AWS:** AWS Lambda, API Gateway, Cognito, EventBridge, S3, IoT Core, CloudWatch, SQS, IAM, Azure DevOps
* **Frontend:** Angular, React.js, HTML5, CSS3
* **Databases:** MySQL, MongoDB, DynamoDB, Qdrant (Vector Database)

#### 🚀 What I Excel At
* Designing scalable serverless microservices on AWS.
* Integrating vector similarity searches and local LLM pipelines (RAG systems).
* Securing REST routing endpoints employing JWT and Role-Based Access Controls (RBAC).

Feel free to browse my featured projects or drop a message down in the **Contact** page!`
};

// Export config if used in module environment, otherwise let it exist on global window
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}
