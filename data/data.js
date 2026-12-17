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
    "titulo": "Data Master & Técnico de Controlo de Gestão",
    "localizacao": "Luanda, Angola",
    "resumo": "Transformo dados em decisões: reporting financeiro, KPIs, dashboards e automação de processos com SAP, Excel, Power BI e SQL.",
    "sobre": [
      "Sou Engenheiro Informático e trabalho como Data Master e Técnico de Controlo de Gestão no Grupo TBA – Top Brands Angola, onde garanto a qualidade da informação e o reporting que apoia as chefias na tomada de decisão.",
      "A minha abordagem junta governança de dados, rigor financeiro e automação: padronizo dados mestres, valido margens, CMV e receita, e construo relatórios que poupam tempo e reduzem erros.",
      "Fora do trabalho, sou analista da comunidade CLAS (Clube de Leitura do Artigo Semanal), com mais de 400 membros em Angola, onde aplico análise de dados à gestão de uma comunidade."
    ],
    "email": "",
    "linkedin": "",
    "github": "https://github.com/Carva47",
    "whatsapp": "",
    "cv": "",
    "competencias": {
      "Análise & BI": [
        "Power BI",
        "DAX",
        "KPIs",
        "Storytelling com dados",
        "Dashboards executivos"
      ],
      "Dados & Sistemas": [
        "SQL",
        "SAP",
        "Excel avançado",
        "Power Query",
        "Governança de dados"
      ],
      "Finanças & Gestão": [
        "Controlo de gestão",
        "Reporting financeiro",
        "Margem & CMV",
        "Coordenação entre departamentos"
      ]
    },
    "formacao": [
      {
        "curso": "Licenciatura em Engenharia Informática",
        "instituicao": "ISPIL — Luanda",
        "periodo": "Concluída em 2023/2024"
      }
    ],
    "experiencia": [
      {
        "cargo": "Data Master & Técnico de Controlo de Gestão",
        "empresa": "Grupo TBA – Top Brands Angola",
        "periodo": "Actual",
        "pontos": [
          "Gestão e qualidade dos dados mestres e governança de dados.",
          "Monitorização de KPIs e produção de reporting financeiro para as chefias.",
          "Coordenação transversal com vários departamentos."
        ]
      },
      {
        "cargo": "Analista da comunidade",
        "empresa": "CLAS — Clube de Leitura do Artigo Semanal",
        "periodo": "Voluntariado",
        "pontos": [
          "Sistema de gestão e análise de membros (400+) em Google Workspace."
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
      "titulo": "Automação do reporting mensal de MBM (Margem Bruta de Mercadoria)",
      "area": "Controlo de Gestão & Finanças",
      "descricao": "Automação do processo mensal de reporting da margem bruta, reduzindo trabalho manual e erros de consolidação.",
      "resultado": "Menos tempo de fecho mensal e maior fiabilidade dos números apresentados às chefias.",
      "ferramentas": [
        "Excel",
        "SAP",
        "Power Query"
      ],
      "ano": 2026,
      "link": "",
      "imagem": "",
      "destaque": true
    },
    {
      "titulo": "Relatórios diários automatizados para as chefias",
      "area": "",
      "descricao": "Extracção do SAP e validação automática de margem, CMV e receita para os relatórios diários enviados à gestão.",
      "resultado": "Relatórios consistentes, validados e entregues mais cedo.",
      "ferramentas": [
        "SAP",
        "Excel",
        "Validação de dados"
      ],
      "ano": 2026,
      "link": "",
      "imagem": "",
      "destaque": true
    },
    {
      "titulo": "Sistema de gestão e analytics de membros do CLAS",
      "area": "Business Intelligence & Dashboards",
      "descricao": "Sistema construído em Google Workspace para gerir e analisar mais de 400 membros de uma comunidade de leitura.",
      "resultado": "Visão consolidada de participação e crescimento da comunidade.",
      "ferramentas": [
        "Google Sheets",
        "Apps Script",
        "Looker Studio"
      ],
      "ano": 2026,
      "link": "",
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
      "data": "2024",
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
