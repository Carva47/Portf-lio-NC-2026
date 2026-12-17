/* =====================================================================
   ÚNICO FICHEIRO QUE PRECISAS DE EDITAR PARA ACTUALIZAR O PORTFÓLIO
   ---------------------------------------------------------------------
   • perfil        -> os teus dados pessoais, competências, formação, experiência
   • projectos     -> um objecto por projecto
   • certificados  -> um objecto por certificado
   • conquistas    -> badges do carrossel (imagem em assets/conquistas/)
   • areas         -> (opcional) ícone de cada área
   Se deixares "area" vazia, o site classifica automaticamente pelas
   palavras-chave do título, descrição e ferramentas.
   Para adicionar certificados, projectos ou conquistas, pede no chat com o Claude
   ou acrescenta um objecto nas listas abaixo.
   ===================================================================== */
window.PORTFOLIO = {
  "perfil": {
    "nome": "Nvuala Carvalho Canvula",
    "titulo": "Analista de Dados & Business Intelligence | Dados Mestres | Controlo de Gestão",
    "localizacao": "Luanda, Angola",
    "resumo": "Transformo dados em decisões: validação de dados empresariais, reporting de gestão, dashboards e automação com SAP, Excel, Power Query e Power BI.",
    "sobre": [
      "Licenciado em Engenharia Informática, trabalho no Grupo TBA – Top Brands Angola como Técnico de Dados Mestres e Controlo de Gestão: validação e reconciliação de dados, inventários, análise de divergências e reports de gestão para directores e unidades de negócio.",
      "A minha abordagem junta qualidade e governação dos dados, rigor operacional e automação. Substituí, por exemplo, uma preparação manual em Excel por uma solução em Power BI, reduzindo o tempo de preparação de 30+ para menos de 10 minutos por execução.",
      "Complemento o percurso com formação em Excel e Power BI (Updata, Consultoria GAR), docência em programação, gestão da comunidade CLAS e desenvolvimento Web."
    ],
    "email": "nvualacanvula@gmail.com",
    "linkedin": "https://www.linkedin.com/in/nvuala-carvalho",
    "github": "https://github.com/Carva47",
    "whatsapp": "",
    "cv": "",
    "competencias": {
      "Análise & BI": [
        "Power BI",
        "Modelação e visualização de dados",
        "Reporting de gestão",
        "Microsoft Fabric"
      ],
      "Dados & Sistemas": [
        "Excel avançado",
        "Power Query",
        "SQL e MySQL",
        "SAP MM (MM42, MM46, MIGO, ME22N)",
        "SIGAV",
        "Python"
      ],
      "Dados Mestres & Gestão": [
        "Validação e reconciliação de dados",
        "Inventários e divergências",
        "Controlo de gestão",
        "Governação de dados"
      ],
      "Web, Design & IA": [
        "HTML, CSS, JavaScript",
        "Figma",
        "Ferramentas de IA"
      ]
    },
    "formacao": [
      {
        "curso": "Licenciatura em Engenharia Informática",
        "instituicao": "ISPIL — Instituto Superior Politécnico Intercontinental de Luanda",
        "periodo": "2019 – 2025"
      }
    ],
    "experiencia": [
      {
        "cargo": "Técnico de Dados Mestres e Controlo de Gestão",
        "empresa": "Grupo TBA – Top Brands Angola",
        "periodo": "Mar 2025 – Presente",
        "pontos": [
          "Conferência de movimentos intragrupo, análise de diferenças e acompanhamento de regularizações.",
          "Validação de divergências em Pedidos Máquina e entre valores facturados e entradas de mercadorias (MIGO).",
          "Tratamento, validação e encerramento de inventários: stock físico vs. contabilístico.",
          "Reports diários e semanais (Retalho, Flash Diário, Velodis, ASK4…) com consistência entre MAXI, SAP e SIGAV.",
          "Projecto ASK4: solução em Power BI (SIGAV + Excel) que cortou a preparação de 30+ min para menos de 10 min."
        ]
      },
      {
        "cargo": "Gestor e Analista de Comunidade",
        "empresa": "CLAS — Clube de Leitura do Artigo Semanal",
        "periodo": "Final de 2025 – Presente",
        "pontos": [
          "Gestão da comunidade e análise de participação e indicadores de actividade dos membros."
        ]
      },
      {
        "cargo": "Formador de Excel e Power BI",
        "empresa": "Updata",
        "periodo": "2025 – Presente",
        "pontos": [
          "Formação em Excel (básico a avançado) e Power BI, com foco em competências práticas de análise de dados."
        ]
      },
      {
        "cargo": "Formador de Excel, básico ao avançado",
        "empresa": "Consultoria GAR",
        "periodo": "2025 – 2026",
        "pontos": [
          "Formação prática em Excel e ferramentas de produtividade e análise de dados."
        ]
      },
      {
        "cargo": "Professor de Técnicas de Linguagens de Programação",
        "empresa": "Instituto Técnico de Cacuaco Carolina Lau",
        "periodo": "2024 – 2025",
        "pontos": [
          "Docência e acompanhamento do desenvolvimento técnico dos alunos."
        ]
      },
      {
        "cargo": "Técnico de TI e Formador de Excel",
        "empresa": "Daniel Sapateiro Business School and Executive Consulting",
        "periodo": "2022 – 2023",
        "pontos": [
          "Apoio técnico, formação em Excel e contacto com SAP para análise e gestão de dados."
        ]
      }
    ]
  },
  "areas": {
    "Business Intelligence & Dashboards": {
      "icone": "📊"
    },
    "Controlo de Gestão & Finanças": {
      "icone": "💹"
    },
    "Excel & Automação": {
      "icone": "⚙️"
    },
    "Bases de Dados & SQL": {
      "icone": "🗄️"
    },
    "SAP & ERP": {
      "icone": "🏭"
    },
    "Governança de Dados": {
      "icone": "🛡️"
    },
    "Python & Análise de Dados": {
      "icone": "🐍"
    },
    "Inteligência Artificial": {
      "icone": "🤖"
    },
    "Desenvolvimento Web": {
      "icone": "💻"
    },
    "Redes & Infraestrutura": {
      "icone": "🌐"
    },
    "Marketing Digital": {
      "icone": "📣"
    },
    "Gestão & Liderança": {
      "icone": "🧭"
    },
    "Inglês & Línguas": {
      "icone": "🌍"
    },
    "Outros": {
      "icone": "◆"
    }
  },
  "projectos": [
    {
      "titulo": "Reporting ASK4 em Power BI",
      "area": "Business Intelligence & Dashboards",
      "descricao": "Solução de BI em Power BI, integrando dados do SIGAV e Excel, que substituiu uma preparação manual com várias operações em Excel.",
      "resultado": "Tempo de preparação reduzido de 30+ minutos para menos de 10 por execução.",
      "ferramentas": [
        "Power BI",
        "Power Query",
        "Excel",
        "SIGAV",
        "SAP"
      ],
      "ano": 2025,
      "link": "",
      "imagem": "",
      "destaque": true
    },
    {
      "titulo": "Relatórios diários automatizados para as chefias",
      "area": "",
      "descricao": "Preparação e validação de reports diários e semanais para chefias e unidades de negócio, com conferência entre MAXI, SAP e SIGAV.",
      "resultado": "Informação consistente e validada para a gestão.",
      "ferramentas": [
        "SAP",
        "Excel",
        "SIGAV",
        "Validação de dados"
      ],
      "ano": 2025,
      "link": "",
      "imagem": "",
      "destaque": true
    },
    {
      "titulo": "Sistema de gestão e analytics de membros do CLAS",
      "area": "Business Intelligence & Dashboards",
      "descricao": "Gestão e análise da participação e dos indicadores de actividade dos membros da comunidade CLAS.",
      "resultado": "Visão consolidada de participação e crescimento da comunidade.",
      "ferramentas": [
        "Google Workspace",
        "Análise de indicadores"
      ],
      "ano": 2025,
      "link": "",
      "imagem": "",
      "destaque": false
    },
    {
      "titulo": "Nkela Studios — website de estúdio fotográfico",
      "area": "Desenvolvimento Web",
      "descricao": "Desenvolvimento individual do website de um estúdio fotográfico em HTML, CSS e JavaScript, com apoio de ferramentas de IA.",
      "resultado": "",
      "ferramentas": [
        "HTML",
        "CSS",
        "JavaScript",
        "IA"
      ],
      "ano": 2026,
      "link": "https://github.com/Carva47",
      "imagem": "",
      "destaque": false
    }
  ],
  "certificados": [
    {
      "titulo": "Introdução à Experiência Santander 2025 - 2º Semestre",
      "emissor": "DIO · Santander",
      "area": "Outros",
      "data": "2025-11",
      "horas": 1,
      "ferramentas": [],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Ambiente de Desenvolvimento e Primeiros Passos com Python",
      "emissor": "DIO",
      "area": "Python & Análise de Dados",
      "data": "2025-11",
      "horas": 1,
      "ferramentas": [
        "Python"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Introdução ao Excel com Inteligência Artificial",
      "emissor": "DIO · Santander",
      "area": "Excel & Automação",
      "data": "2025-12",
      "horas": 1,
      "ferramentas": [
        "Excel",
        "IA"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Mentoria: Automatizando Decisões com Dados",
      "emissor": "DIO",
      "area": "Business Intelligence & Dashboards",
      "data": "2026-01",
      "horas": 2,
      "ferramentas": [
        "Análise de dados"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Projecto: Ferramenta de Controle de Investimentos com Excel",
      "emissor": "DIO",
      "area": "Controlo de Gestão & Finanças",
      "data": "2026-01",
      "horas": 2,
      "ferramentas": [
        "Excel"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Trabalhando com Fórmulas no Excel",
      "emissor": "DIO",
      "area": "Excel & Automação",
      "data": "2026-01",
      "horas": 8,
      "ferramentas": [
        "Excel",
        "Fórmulas"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Introdução a Dashboards",
      "emissor": "DIO",
      "area": "Business Intelligence & Dashboards",
      "data": "2026-01",
      "horas": 1,
      "ferramentas": [
        "Dashboards"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Trabalhando com Microsoft Copilot",
      "emissor": "DIO",
      "area": "Inteligência Artificial",
      "data": "2026-01",
      "horas": 1,
      "ferramentas": [
        "Microsoft Copilot"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Utilizando Microsoft Copilot para escrever consultas SQL",
      "emissor": "DIO",
      "area": "Bases de Dados & SQL",
      "data": "2026-01",
      "horas": 2,
      "ferramentas": [
        "SQL",
        "Microsoft Copilot"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Criando um Processo de ETL com Excel e Power Query",
      "emissor": "DIO",
      "area": "Excel & Automação",
      "data": "2026-01",
      "horas": 1,
      "ferramentas": [
        "Excel",
        "Power Query",
        "ETL"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Analisando Bases de Dados com Excel e Copilot",
      "emissor": "DIO",
      "area": "Excel & Automação",
      "data": "2026-01",
      "horas": 1,
      "ferramentas": [
        "Excel",
        "Copilot"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Projecto: Dashboard de Vendas do Xbox com Excel",
      "emissor": "DIO",
      "area": "Business Intelligence & Dashboards",
      "data": "2026-01",
      "horas": 2,
      "ferramentas": [
        "Excel",
        "Dashboards"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Criando Dashboards com Excel",
      "emissor": "DIO",
      "area": "Business Intelligence & Dashboards",
      "data": "2026-01",
      "horas": 10,
      "ferramentas": [
        "Excel",
        "Dashboards"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Bootcamp Santander - Excel com Inteligência Artificial (2º Semestre)",
      "emissor": "DIO · Santander",
      "area": "Excel & Automação",
      "data": "2026-01",
      "horas": 26,
      "ferramentas": [
        "Excel",
        "IA"
      ],
      "descricao": "Bootcamp de 26 horas sobre análise de dados e automação em Excel com apoio de IA.",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Introdução ao Excel e Power BI Dashboards com a Klabin 2026",
      "emissor": "DIO · Klabin",
      "area": "Business Intelligence & Dashboards",
      "data": "2026-01",
      "horas": 1,
      "ferramentas": [
        "Excel",
        "Power BI"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Boas-vindas à Aceleração: AI Reports com Excel, GPT Agents e Claude Code",
      "emissor": "DIO",
      "area": "Inteligência Artificial",
      "data": "2026-06",
      "horas": 1,
      "ferramentas": [
        "Excel",
        "GPT Agents",
        "Claude Code"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Introdução a AI Reports",
      "emissor": "DIO",
      "area": "Inteligência Artificial",
      "data": "2026-06",
      "horas": 1,
      "ferramentas": [
        "AI Reports"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Criando Agentes de Tratamento de Dados",
      "emissor": "DIO",
      "area": "Inteligência Artificial",
      "data": "2026-06",
      "horas": 1,
      "ferramentas": [
        "Agentes de IA",
        "Tratamento de dados"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "AI Reports com Excel, GPT Agents e Claude Code",
      "emissor": "DIO",
      "area": "Inteligência Artificial",
      "data": "2026-06",
      "horas": 5,
      "ferramentas": [
        "Excel",
        "GPT Agents",
        "Claude Code"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Projecto: Dashboard da Porsche com Agentes de IA",
      "emissor": "DIO",
      "area": "Business Intelligence & Dashboards",
      "data": "2026-06",
      "horas": 2,
      "ferramentas": [
        "Dashboards",
        "Agentes de IA"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Aceleração: AI Reports com Excel, GPT Agents e Claude Code",
      "emissor": "DIO · Santander",
      "area": "Inteligência Artificial",
      "data": "2026-06",
      "horas": 1,
      "ferramentas": [
        "Excel",
        "GPT Agents",
        "Claude Code"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Fundamentos de IA Generativa (Universia 2026)",
      "emissor": "DIO · Universia",
      "area": "Inteligência Artificial",
      "data": "2026-07",
      "horas": 1,
      "ferramentas": [
        "IA Generativa"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Bootcamp Universia - Primeiros Passos em Power BI",
      "emissor": "DIO · Universia",
      "area": "Business Intelligence & Dashboards",
      "data": "2026-07",
      "horas": 1,
      "ferramentas": [
        "Power BI"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Potencializando Estudos e Carreira com IA (Chatbots, Copilotos e Agentes)",
      "emissor": "DIO",
      "area": "Inteligência Artificial",
      "data": "2026-08",
      "horas": 2,
      "ferramentas": [
        "Chatbots",
        "Copilotos",
        "Agentes"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Aceleração Microsoft Week - AI Data Engineering",
      "emissor": "DIO",
      "area": "Inteligência Artificial",
      "data": "2026-08",
      "horas": 1,
      "ferramentas": [
        "Engenharia de dados",
        "IA"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Fundamentos da IA Moderna: Machine Learning, LLMs, IA Generativa e Agentes",
      "emissor": "DIO",
      "area": "Inteligência Artificial",
      "data": "2026-08",
      "horas": 2,
      "ferramentas": [
        "Machine Learning",
        "LLMs",
        "IA Generativa"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Introdução à Engenharia de Prompts",
      "emissor": "DIO",
      "area": "Inteligência Artificial",
      "data": "2026-08",
      "horas": 1,
      "ferramentas": [
        "Prompt engineering"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Projecto: Treinando uma IA de Aprendizagem com NotebookLM",
      "emissor": "DIO",
      "area": "Inteligência Artificial",
      "data": "2026-08",
      "horas": 4,
      "ferramentas": [
        "NotebookLM"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Introdução à Inteligência Artificial e Agentes",
      "emissor": "DIO",
      "area": "Inteligência Artificial",
      "data": "2026-08",
      "horas": 11,
      "ferramentas": [
        "IA",
        "Agentes"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Introdução à Análise de Dados com SQL",
      "emissor": "DIO",
      "area": "Bases de Dados & SQL",
      "data": "2026-08",
      "horas": 3,
      "ferramentas": [
        "SQL"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Fundamentos Teóricos sobre ETL",
      "emissor": "DIO",
      "area": "Bases de Dados & SQL",
      "data": "2026-08",
      "horas": 1,
      "ferramentas": [
        "ETL"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Primeiros Passos com Power BI",
      "emissor": "DIO",
      "area": "Business Intelligence & Dashboards",
      "data": "2026-09",
      "horas": 3,
      "ferramentas": [
        "Power BI"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Fundamentos de BI",
      "emissor": "DIO",
      "area": "Business Intelligence & Dashboards",
      "data": "2026-09",
      "horas": 10,
      "ferramentas": [
        "Business Intelligence"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Projecto: Análise de um Dashboard de Vendas no Power BI",
      "emissor": "DIO",
      "area": "Business Intelligence & Dashboards",
      "data": "2026-09",
      "horas": 1,
      "ferramentas": [
        "Power BI"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Introdução à Inteligência Artificial",
      "emissor": "DIO",
      "area": "Inteligência Artificial",
      "data": "2026-11",
      "horas": 1,
      "ferramentas": [
        "IA"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Fundamentos de Business Intelligence (BI)",
      "emissor": "DIO",
      "area": "Business Intelligence & Dashboards",
      "data": "2024-06",
      "horas": 2,
      "ferramentas": [
        "Business Intelligence"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Princípios de Desenvolvimento Colaborativo",
      "emissor": "DIO",
      "area": "Desenvolvimento Web",
      "data": "2023-12",
      "horas": 6,
      "ferramentas": [
        "Git",
        "GitHub"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Introdução ao Desenvolvimento Web com JavaScript",
      "emissor": "DIO",
      "area": "Desenvolvimento Web",
      "data": "2023-11",
      "horas": 1,
      "ferramentas": [
        "JavaScript"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Discover — Programação Web",
      "emissor": "Rocketseat",
      "area": "Desenvolvimento Web",
      "data": "2023-07",
      "horas": 12,
      "ferramentas": [
        "HTML",
        "CSS",
        "JavaScript",
        "Git",
        "GitHub"
      ],
      "descricao": "Fundamentos de programação web: HTML, CSS, JavaScript, Git e GitHub.",
      "link": "https://app.rocketseat.com.br/certificates/3e8ae1b7-290f-4581-8ef3-08b7b37206b1",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "NSE 2 Network Security Associate",
      "emissor": "Fortinet",
      "area": "Redes & Infraestrutura",
      "data": "2023-08",
      "horas": "",
      "ferramentas": [
        "Segurança de redes",
        "Fortinet"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "NSE 3 Network Security Associate",
      "emissor": "Fortinet",
      "area": "Redes & Infraestrutura",
      "data": "2023-09",
      "horas": "",
      "ferramentas": [
        "Segurança de redes",
        "Fortinet"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Estágio formativo de Informática: Software, Hardware e Redes",
      "emissor": "Mundo da Tecnologia Training Center (INEFOP)",
      "area": "Redes & Infraestrutura",
      "data": "2022-01",
      "horas": 60,
      "ferramentas": [
        "Software",
        "Hardware",
        "Redes"
      ],
      "descricao": "Estágio formativo de 60 horas, concluído com classificação final de 92%.",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Microsoft Excel com Copilot: Análise de Dados Orientada por IA",
      "emissor": "LinkedIn Learning",
      "area": "Excel & Automação",
      "data": "2024-07",
      "horas": 1,
      "ferramentas": [
        "Excel",
        "Copilot",
        "Análise de dados"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Bootcamp Power BI — Missão Zero",
      "emissor": "Xperiun",
      "area": "Business Intelligence & Dashboards",
      "data": "2024-12",
      "horas": 10,
      "ferramentas": [
        "Power BI"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Excel",
      "emissor": "SOA",
      "area": "Excel & Automação",
      "data": "2025-11",
      "horas": 8,
      "ferramentas": [
        "Excel"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Power BI",
      "emissor": "SOA",
      "area": "Business Intelligence & Dashboards",
      "data": "2026-07",
      "horas": 8,
      "ferramentas": [
        "Power BI"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Storytelling para Marketing Digital",
      "emissor": "SOA",
      "area": "Marketing Digital",
      "data": "2026-07",
      "horas": 8,
      "ferramentas": [
        "Storytelling",
        "Marketing digital"
      ],
      "descricao": "",
      "link": "",
      "ficheiro": "",
      "imagem": ""
    },
    {
      "titulo": "Introducing Joule Studio (Beginner)",
      "emissor": "SAP Learning",
      "area": "SAP & ERP",
      "data": "2026-11",
      "horas": "",
      "ferramentas": [
        "Joule Studio",
        "IA generativa",
        "n8n"
      ],
      "descricao": "Joule Studio e agentes Joule Work na SAP Business AI Platform.",
      "link": "https://badger.learning.sap.com/verify/xitan-tiruk-lidod-gibil-kidid",
      "ficheiro": "",
      "imagem": ""
    }
  ],
  "conquistas": [
    {
      "titulo": "Licenciatura em Engenharia Informática",
      "emissor": "ISPIL",
      "data": "2025",
      "imagem": "",
      "icone": "🎓",
      "descricao": ""
    },
    {
      "titulo": "Fortinet NSE 1 Associate",
      "emissor": "Fortinet",
      "data": "",
      "imagem": "assets/conquistas/fortinet-nse1.webp",
      "icone": "🏅",
      "descricao": ""
    },
    {
      "titulo": "Fortinet NSE 2 Associate",
      "emissor": "Fortinet",
      "data": "2023-08",
      "imagem": "assets/conquistas/fortinet-nse2.webp",
      "icone": "🏅",
      "descricao": ""
    },
    {
      "titulo": "Fortinet NSE 3 Associate",
      "emissor": "Fortinet",
      "data": "2023-09",
      "imagem": "assets/conquistas/fortinet-nse3.webp",
      "icone": "🏅",
      "descricao": ""
    },
    {
      "titulo": "Membro Aventureiro",
      "emissor": "Xperiun",
      "data": "",
      "imagem": "assets/conquistas/xperiun-membro-aventureiro.webp",
      "icone": "🏅",
      "descricao": "90 dias de cadastro a explorar o mundo dos dados."
    },
    {
      "titulo": "Bootcamp Santander · Excel com IA",
      "emissor": "DIO",
      "data": "2026-01",
      "imagem": "",
      "icone": "🏆",
      "descricao": "26 horas de formação."
    },
    {
      "titulo": "SAP Learning · Introducing Joule Studio",
      "emissor": "SAP Learning",
      "data": "2026-11",
      "imagem": "",
      "icone": "🏅",
      "descricao": ""
    },
    {
      "titulo": "DevFest Luanda 2023",
      "emissor": "GDG Luanda",
      "data": "2023-12",
      "imagem": "",
      "icone": "🎤",
      "descricao": "Participação no maior evento tech de Luanda."
    }
  ]
};
