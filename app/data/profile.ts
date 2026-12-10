export const resumeUrl = "/Abdallah%20Khaled%20%E2%80%94%20CV.pdf";

export const skills: { category: string; entries: string[] }[] = [
  { category: "Data Engineering", entries: ["Oracle Database", "Oracle SQL", "PL/SQL", "Stored Procedures", "ETL", "Data Warehousing", "Data Transformation", "Data Validation", "TOAD"] },
  { category: "Analytics & BI", entries: ["Power BI", "SSRS / Report Builder", "Python", "Pandas", "Excel"] },
  { category: "Programming", entries: ["Python", "SQL", "JavaScript", "TypeScript"] },
  { category: "Backend", entries: ["Node.js", "Express.js", "REST APIs"] },
  { category: "Frontend", entries: ["React", "Next.js", "HTML5", "CSS3"] },
  { category: "AI & Machine Learning", entries: ["Scikit-learn", "RAG", "Embeddings"] },
  { category: "Databases", entries: ["Oracle", "PostgreSQL", "MySQL", "MongoDB", "Neo4j"] },
  { category: "Developer Tools", entries: ["Git", "GitHub", "Docker", "Postman"] },
];

export const currentExperience = {
  role: "Mid-Level Data Engineer",
  company: "MCDR (Misr El-Makasa)",
  period: "October 2026 – Present",
  location: "New Cairo, Egypt",
  responsibilities: [
    "Develop and maintain Oracle SQL queries and PL/SQL stored procedures for financial market data processing across data warehouse layers.",
    "Build and maintain ETL workflows, data transformations, and validation checks for capital-market data.",
    "Use Oracle TOAD for database development, debugging, and troubleshooting.",
    "Develop analytical datasets, Power BI dashboards, and reports in Report Builder (SSRS).",
    "Built a parameter-driven scoring model in Oracle PL/SQL, refreshed by scheduled jobs and surfaced in Power BI dashboards.",
    "Trace data issues to root cause in source mappings, reconcile metrics against source systems, and define data quality rules for core data entities.",
  ],
};
