/* English version of the portfolio content.
   Overlays data.js: same order/keys, only the texts that change.
   - perfil / projectos / conquistas: matched by position (same order as data.js)
   - certificados: matched by the Portuguese "titulo"
   - areas: Portuguese area name -> English name */
window.PORTFOLIO_EN = {
  perfil: {
    titulo: "Data Analyst · Business Intelligence · Master Data & Management Control",
    resumo: "I turn data into decisions: management reporting, KPIs, Power BI dashboards and process automation with SAP, Excel, Power Query and SQL.",
    sobre: [
      "I am a Computer Engineer working as Master Data & Management Control Technician at Grupo TBA – Top Brands Angola, where I validate and reconcile business data, track inventories and prepare the daily and weekly reports that support management.",
      "I replaced manual Excel processes with Power BI solutions: in the ASK4 reporting, preparation time dropped from at least 30 minutes to under 10 per run.",
      "I am also an Excel and Power BI trainer, community manager and analyst at CLAS, and I build websites with HTML, CSS and JavaScript."
    ],
    competencias: {
      "Analytics & BI": ["Power BI", "Power Query", "Data modelling", "Dashboards", "Data storytelling"],
      "Data & Systems": ["Advanced Excel", "SQL & MySQL", "SAP MM (MIGO, ME22N)", "SIGAV", "Python", "Microsoft Fabric"],
      "Master data management": ["Validation & consistency", "Data quality", "Inventory reconciliation", "Discrepancy analysis"],
      "Web, design & AI": ["HTML, CSS, JavaScript", "Figma", "AI tools"],
      "Training & Management": ["Excel & Power BI training", "Community management", "Management reporting"]
    },
    formacao: [
      { curso: "Bachelor's degree in Computer Engineering", periodo: "2019 – 2025" }
    ],
    experiencia: [
      { cargo: "Master Data & Management Control Technician", periodo: "Mar 2025 – Present", pontos: [
        "Checking intragroup movements, analysing differences and following up on their regularisation.",
        "Processing, validating and closing inventories: physical vs accounting stock and discrepancies.",
        "Preparing and validating daily and weekly reports (Retail, Daily Flash, Velodis, ASK4) and ensuring consistency between reports, SAP and SIGAV.",
        "ASK4 project: Power BI solution that cut preparation time from 30+ min to under 10 min."] },
      { cargo: "Excel & Power BI Trainer", periodo: "2025 – Present", pontos: ["Excel training (basic to advanced) and Power BI, focused on practical data analysis skills."] },
      { cargo: "Community Manager & Analyst", periodo: "Late 2025 – Present", pontos: ["Community management and analysis of participation and member activity indicators."] },
      { cargo: "Excel Trainer, basic to advanced", periodo: "2025 – 2026", pontos: ["Excel training and hands-on guidance in analysis and productivity tools."] },
      { cargo: "Teacher of Programming Language Techniques", periodo: "2024 – 2025", pontos: ["Teaching programming and supporting students' technical development."] },
      { cargo: "IT Technician & Excel Trainer", periodo: "2022 – 2023", pontos: ["IT technical support, Excel training and exposure to SAP for data analysis and management."] }
    ]
  },
  areas: {
    "Business Intelligence & Dashboards": "Business Intelligence & Dashboards",
    "Controlo de Gestão & Finanças": "Management Control & Finance",
    "Excel & Automação": "Excel & Automation",
    "Bases de Dados & SQL": "Databases & SQL",
    "SAP & ERP": "SAP & ERP",
    "Governança de Dados": "Data Governance",
    "Python & Análise de Dados": "Python & Data Analysis",
    "Inteligência Artificial": "Artificial Intelligence",
    "Desenvolvimento Web": "Web Development",
    "Redes & Infraestrutura": "Networks & Infrastructure",
    "Marketing Digital": "Digital Marketing",
    "Gestão & Liderança": "Management & Leadership",
    "Inglês & Línguas": "English & Languages",
    "Outros": "Other"
  },
  projectos: [
    { titulo: "ASK4 reporting in Power BI", descricao: "BI solution in Power BI using SIGAV and Excel data, replacing a manual Excel process.", resultado: "Preparation time reduced from 30+ minutes to under 10 minutes per run." },
    { titulo: "Monthly MBM (Gross Merchandise Margin) reporting automation", descricao: "Automation of the monthly gross margin reporting process, reducing manual work and consolidation errors.", resultado: "Shorter monthly close and more reliable figures presented to management." },
    { titulo: "Automated daily reports for management", descricao: "SAP extraction and automatic validation of margin, COGS and revenue for the daily reports sent to management.", resultado: "Consistent, validated reports delivered earlier." },
    { titulo: "CLAS member management and analytics system", descricao: "Google Workspace system to manage and analyse 400+ members of a reading community.", resultado: "Consolidated view of community participation and growth." },
    { titulo: "Nkela Studios — photography studio website", descricao: "Solo development of a photography studio website in HTML, CSS and JavaScript, with the support of AI tools.", resultado: "" }
  ],
  certificados: {
    "Introdução à Experiência Santander 2025 - 2º Semestre": "Introduction to the Santander Experience 2025 – 2nd Semester",
    "Ambiente de Desenvolvimento e Primeiros Passos com Python": "Development Environment and First Steps with Python",
    "Introdução ao Excel com Inteligência Artificial": "Introduction to Excel with Artificial Intelligence",
    "Mentoria: Automatizando Decisões com Dados": "Mentoring: Automating Decisions with Data",
    "Projecto: Ferramenta de Controle de Investimentos com Excel": "Project: Investment Tracking Tool with Excel",
    "Trabalhando com Fórmulas no Excel": "Working with Formulas in Excel",
    "Introdução a Dashboards": "Introduction to Dashboards",
    "Trabalhando com Microsoft Copilot": "Working with Microsoft Copilot",
    "Utilizando Microsoft Copilot para escrever consultas SQL": "Using Microsoft Copilot to Write SQL Queries",
    "Criando um Processo de ETL com Excel e Power Query": "Building an ETL Process with Excel and Power Query",
    "Analisando Bases de Dados com Excel e Copilot": "Analysing Databases with Excel and Copilot",
    "Projecto: Dashboard de Vendas do Xbox com Excel": "Project: Xbox Sales Dashboard in Excel",
    "Criando Dashboards com Excel": "Building Dashboards with Excel",
    "Bootcamp Santander - Excel com Inteligência Artificial (2º Semestre)": "Santander Bootcamp – Excel with Artificial Intelligence (2nd Semester)",
    "Introdução ao Excel e Power BI Dashboards com a Klabin 2026": "Introduction to Excel and Power BI Dashboards with Klabin 2026",
    "Boas-vindas à Aceleração: AI Reports com Excel, GPT Agents e Claude Code": "Welcome to the Acceleration: AI Reports with Excel, GPT Agents and Claude Code",
    "Introdução a AI Reports": "Introduction to AI Reports",
    "Criando Agentes de Tratamento de Dados": "Building Data Processing Agents",
    "AI Reports com Excel, GPT Agents e Claude Code": "AI Reports with Excel, GPT Agents and Claude Code",
    "Projecto: Dashboard da Porsche com Agentes de IA": "Project: Porsche Dashboard with AI Agents",
    "Aceleração: AI Reports com Excel, GPT Agents e Claude Code": "Acceleration: AI Reports with Excel, GPT Agents and Claude Code",
    "Fundamentos de IA Generativa (Universia 2026)": "Generative AI Fundamentals (Universia 2026)",
    "Bootcamp Universia - Primeiros Passos em Power BI": "Universia Bootcamp – First Steps in Power BI",
    "Potencializando Estudos e Carreira com IA (Chatbots, Copilotos e Agentes)": "Boosting Studies and Career with AI (Chatbots, Copilots and Agents)",
    "Aceleração Microsoft Week - AI Data Engineering": "Microsoft Week Acceleration – AI Data Engineering",
    "Fundamentos da IA Moderna: Machine Learning, LLMs, IA Generativa e Agentes": "Modern AI Fundamentals: Machine Learning, LLMs, Generative AI and Agents",
    "Introdução à Engenharia de Prompts": "Introduction to Prompt Engineering",
    "Projecto: Treinando uma IA de Aprendizagem com NotebookLM": "Project: Training a Learning AI with NotebookLM",
    "Introdução à Inteligência Artificial e Agentes": "Introduction to Artificial Intelligence and Agents",
    "Introdução à Análise de Dados com SQL": "Introduction to Data Analysis with SQL",
    "Fundamentos Teóricos sobre ETL": "Theoretical Foundations of ETL",
    "Primeiros Passos com Power BI": "First Steps with Power BI",
    "Fundamentos de BI": "BI Fundamentals",
    "Projecto: Análise de um Dashboard de Vendas no Power BI": "Project: Analysing a Sales Dashboard in Power BI",
    "Introdução à Inteligência Artificial": "Introduction to Artificial Intelligence",
    "Fundamentos de Business Intelligence (BI)": "Business Intelligence (BI) Fundamentals",
    "Princípios de Desenvolvimento Colaborativo": "Principles of Collaborative Development",
    "Introdução ao Desenvolvimento Web com JavaScript": "Introduction to Web Development with JavaScript",
    "Discover — Programação Web": "Discover — Web Programming",
    "Estágio formativo de Informática: Software, Hardware e Redes": "IT Training Internship: Software, Hardware and Networks",
    "Microsoft Excel com Copilot: Análise de Dados Orientada por IA": "Microsoft Excel with Copilot: AI-Driven Data Analysis",
    "Bootcamp Power BI — Missão Zero": "Power BI Bootcamp — Mission Zero",
    "Storytelling para Marketing Digital": "Storytelling for Digital Marketing",
    "Visão Geral do Power BI": "Power BI Overview",
    "Análises de Dados com Power BI": "Data Analysis with Power BI",
    "Engenharia de Dados": "Data Engineering",
    "Fundamentos da Linguagem Python para Análise de Dados": "Python Language Fundamentals for Data Analysis",
    "Desenvolvimento Front-End com Angular": "Front-End Development with Angular",
    "Simplifica Excel Express": "Simplifica Excel Express"
  },
  certDescricoes: {
    "Bootcamp Santander - Excel com Inteligência Artificial (2º Semestre)": "26-hour bootcamp on data analysis and Excel automation with AI support.",
    "Discover — Programação Web": "Web programming fundamentals: HTML, CSS, JavaScript, Git and GitHub.",
    "Estágio formativo de Informática: Software, Hardware e Redes": "60-hour training internship, completed with a final grade of 92%.",
    "Introducing Joule Studio (Beginner)": "Joule Studio and Joule Work agents on the SAP Business AI Platform."
  },
  conquistas: [
    { titulo: "Bachelor's degree in Computer Engineering", descricao: "Computer Engineering degree (2019 – 2025)." },
    { titulo: "Fortinet NSE 1 Associate" },
    { titulo: "Fortinet NSE 2 Associate" },
    { titulo: "Fortinet NSE 3 Associate" },
    { titulo: "Adventurous Member", descricao: "90 days registered, exploring the world of data." },
    { titulo: "Santander Bootcamp · Excel with AI", descricao: "26 hours of training." },
    { titulo: "SAP Learning · Introducing Joule Studio" },
    { titulo: "DevFest Luanda 2023", descricao: "Took part in Luanda's biggest tech event." }
  ]
};
