export const jobsData = [
  {
    id: "dl_dev_coimbatore",
    title: "Junior Deep Learning Developer",
    company: "Apex Tech Labs",
    platform: "LinkedIn",
    salaryRange: "6 - 10 LPA",
    unlockPhaseId: "phase1",
    unlockPercentage: 80,
    skillsRequired: ["Python", "PyTorch Core", "Neural Networks"],
    description: "Train model backbones and translate paper parameters into standard PyTorch training scripts. Optimize dataset loading hooks and classification weights.",
    booleanQuery: '("Deep Learning" OR "PyTorch") AND "Python"'
  },
  {
    id: "data_scientist_coimbatore",
    title: "Associate Data Scientist",
    company: "Zeta Data Systems",
    platform: "Naukri",
    salaryRange: "8 - 12 LPA",
    unlockPhaseId: "phase1",
    unlockPercentage: 100,
    skillsRequired: ["Python", "SQL", "Pandas", "Regression Models"],
    description: "Build clean data pipelines, execute regression analyses, and maintain SQL analytical tables. Create predictive model templates for sales forecasts.",
    booleanQuery: '("Data Scientist" OR "Data Analyst") AND ("Python" OR "SQL")'
  },
  {
    id: "nlp_eng_coimbatore",
    title: "NLP & LLM Specialist",
    company: "Coimbatore NLP Solutions",
    platform: "LinkedIn",
    salaryRange: "12 - 18 LPA",
    unlockPhaseId: "phase2",
    unlockPercentage: 70,
    skillsRequired: ["Transformers", "Tokenization", "LoRA Fine-Tuning", "Python"],
    description: "Adapt and fine-tune open-source models (Llama, Mistral) on custom enterprise datasets using LoRA/QLoRA methods. Build semantic search indexes.",
    booleanQuery: '("NLP Engineer" OR "LLM Specialist") AND ("Python" OR "Transformers")'
  },
  {
    id: "search_eng_coimbatore",
    title: "AI Search & Vector Database Developer",
    company: "Enterprise Retrieval Systems",
    platform: "Naukri",
    salaryRange: "14 - 20 LPA",
    unlockPhaseId: "phase2",
    unlockPercentage: 100,
    skillsRequired: ["Embeddings", "SQL", "Vector DBs", "BM25 Search"],
    description: "Develop scalable document indexing pipelines. Integrate dense vector embeddings with classical keyword queries to build hybrid search pipelines.",
    booleanQuery: '("Search Engineer" OR "Vector Database") AND ("SQL" OR "Python")'
  },
  {
    id: "rag_spec_coimbatore",
    title: "RAG & LangChain Developer",
    company: "Kovai AI Labs",
    platform: "LinkedIn",
    salaryRange: "18 - 25 LPA",
    unlockPhaseId: "phase3",
    unlockPercentage: 80,
    skillsRequired: ["Advanced RAG", "LangChain", "LlamaIndex", "Python"],
    description: "Build production RAG networks over legal and financial documents. Integrate cross-encoders, re-rankers, and document caching tools.",
    booleanQuery: '("RAG Specialist" OR "LangChain Developer") AND "Python"'
  },
  {
    id: "agent_eng_coimbatore",
    title: "Cognitive AI Agent Engineer",
    company: "Synthetix Automations",
    platform: "Naukri",
    salaryRange: "22 - 30 LPA",
    unlockPhaseId: "phase3",
    unlockPercentage: 100,
    skillsRequired: ["LangGraph", "CrewAI", "Function Calling", "Python", "SQL"],
    description: "Design multi-agent graph workflows, coordinate state machine operations, and write schemas for external tools. Focus on high-reliability loops.",
    booleanQuery: '("AI Agent Engineer" OR "LangGraph Developer") AND ("Python" OR "SQL")'
  },
  {
    id: "senior_ai_architect",
    title: "Senior AI Solutions Architect",
    company: "AI Mentor Global Systems",
    platform: "LinkedIn",
    salaryRange: "30 - 45 LPA",
    requiresVerification: true, // Requires Proof of Work Submitted!
    skillsRequired: ["System Design", "vLLM Serving", "Quantization", "NeMo Guardrails"],
    description: "Oversee enterprise-wide generative AI deployments. Serve models at high scale with vLLM, design prompt injection firewalls, and direct architectural patterns.",
    booleanQuery: '("AI Architect" OR "Senior AI Engineer") AND ("vLLM" OR "System Design")'
  },
  {
    id: "lead_data_scientist",
    title: "Lead AI Data Scientist",
    company: "Cognitive Enterprise Labs",
    platform: "Naukri",
    salaryRange: "32 - 50 LPA",
    requiresVerification: true, // Requires Proof of Work Submitted!
    skillsRequired: ["Ragas Evaluation", "Data Drift Guardrails", "LLM Security", "SQL"],
    description: "Govern statistical accuracy across models. Deploy data drift firewalls, construct system evaluation pipelines, and implement strict output testing audits.",
    booleanQuery: '("Lead Data Scientist" OR "Director of AI") AND ("SQL" OR "Evaluation")'
  }
];
