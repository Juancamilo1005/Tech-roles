// Áreas de tecnología y sus especialidades
const AREAS = [
  {
    id: "dev",
    icon: "💻",
    color: "#22d3ee",
    colorTo: "#3b82f6",
    es: { name: "Desarrollo de Software", desc: "Diseño, construcción y mantenimiento de aplicaciones y sistemas de software." },
    en: { name: "Software Development", desc: "Design, building and maintenance of applications and software systems." }
  },
  {
    id: "data",
    icon: "📊",
    color: "#34d399",
    colorTo: "#0ea5e9",
    es: { name: "Datos", desc: "Gestión, análisis e interpretación de datos para generar valor e información." },
    en: { name: "Data", desc: "Management, analysis and interpretation of data to generate value and insight." }
  },
  {
    id: "devops",
    icon: "⚙️",
    color: "#a78bfa",
    colorTo: "#6366f1",
    es: { name: "DevOps & SRE", desc: "Automatización, entrega continua y confiabilidad de sistemas en producción." },
    en: { name: "DevOps & SRE", desc: "Automation, continuous delivery and reliability of production systems." }
  },
  {
    id: "cloud",
    icon: "☁️",
    color: "#38bdf8",
    colorTo: "#818cf8",
    es: { name: "Cloud & Infraestructura", desc: "Diseño y administración de infraestructura, redes y servicios en la nube." },
    en: { name: "Cloud & Infrastructure", desc: "Design and administration of infrastructure, networks and cloud services." }
  },
  {
    id: "security",
    icon: "🔒",
    color: "#f87171",
    colorTo: "#fb923c",
    es: { name: "Ciberseguridad", desc: "Protección de sistemas, redes y datos frente a amenazas digitales." },
    en: { name: "Cybersecurity", desc: "Protection of systems, networks and data against digital threats." }
  },
  {
    id: "ai",
    icon: "🤖",
    color: "#c084fc",
    colorTo: "#f472b6",
    es: { name: "Inteligencia Artificial & Machine Learning", desc: "Creación de modelos y sistemas capaces de aprender y automatizar decisiones." },
    en: { name: "Artificial Intelligence & Machine Learning", desc: "Building models and systems able to learn and automate decisions." }
  },
  {
    id: "qa",
    icon: "🧪",
    color: "#4ade80",
    colorTo: "#22d3ee",
    es: { name: "Calidad & Testing (QA)", desc: "Verificación y aseguramiento de la calidad del software antes y después del lanzamiento." },
    en: { name: "Quality Assurance & Testing (QA)", desc: "Verification and quality assurance of software before and after release." }
  },
  {
    id: "product",
    icon: "🧭",
    color: "#fb7185",
    colorTo: "#a78bfa",
    es: { name: "Producto", desc: "Definición de la visión, estrategia y priorización de productos digitales." },
    en: { name: "Product", desc: "Definition of vision, strategy and prioritization of digital products." }
  },
  {
    id: "ux",
    icon: "🎨",
    color: "#fbbf24",
    colorTo: "#fb7185",
    es: { name: "Diseño UX/UI", desc: "Investigación y diseño de experiencias e interfaces centradas en el usuario." },
    en: { name: "UX/UI Design", desc: "Research and design of user-centered experiences and interfaces." }
  },
  {
    id: "itsupport",
    icon: "🖥️",
    color: "#60a5fa",
    colorTo: "#34d399",
    es: { name: "Soporte IT & Help Desk", desc: "Atención, mantenimiento y soporte técnico de equipos y sistemas para usuarios." },
    en: { name: "IT Support & Help Desk", desc: "Technical support, maintenance and assistance of equipment and systems for users." }
  },
  {
    id: "architecture",
    icon: "🏗️",
    color: "#818cf8",
    colorTo: "#38bdf8",
    es: { name: "Arquitectura de Software & Empresarial", desc: "Diseño de la estructura técnica y tecnológica de sistemas y organizaciones." },
    en: { name: "Software & Enterprise Architecture", desc: "Design of the technical and technological structure of systems and organizations." }
  },
  {
    id: "pm",
    icon: "📋",
    color: "#2dd4bf",
    colorTo: "#60a5fa",
    es: { name: "Gestión de Proyectos & Programas", desc: "Planificación, coordinación y seguimiento de proyectos e iniciativas tecnológicas." },
    en: { name: "Project & Program Management", desc: "Planning, coordination and tracking of technology projects and initiatives." }
  },
  {
    id: "leadership",
    icon: "🚀",
    color: "#f472b6",
    colorTo: "#c084fc",
    es: { name: "Liderazgo Tecnológico", desc: "Dirección estratégica y gestión de equipos y organizaciones de tecnología." },
    en: { name: "Technology Leadership", desc: "Strategic direction and management of technology teams and organizations." }
  }
];

// Especialidades por área
const SPECIALTIES = [
  // dev
  { id: "spec_frontend", areaId: "dev", es: "Frontend", en: "Frontend" },
  { id: "spec_backend", areaId: "dev", es: "Backend", en: "Backend" },
  { id: "spec_fullstack", areaId: "dev", es: "Full Stack", en: "Full Stack" },
  { id: "spec_mobile", areaId: "dev", es: "Desarrollo Móvil", en: "Mobile Development" },
  { id: "spec_embedded", areaId: "dev", es: "Sistemas Embebidos / Firmware", en: "Embedded Systems / Firmware" },
  { id: "spec_game", areaId: "dev", es: "Videojuegos", en: "Game Development" },
  // data
  { id: "spec_dataeng", areaId: "data", es: "Ingeniería de Datos", en: "Data Engineering" },
  { id: "spec_analytics", areaId: "data", es: "Analítica & BI", en: "Analytics & BI" },
  { id: "spec_datascience", areaId: "data", es: "Ciencia de Datos", en: "Data Science" },
  { id: "spec_datagov", areaId: "data", es: "Gobierno de Datos", en: "Data Governance" },
  { id: "spec_dataleadership", areaId: "data", es: "Liderazgo de Datos", en: "Data Leadership" },
  // devops
  { id: "spec_devopseng", areaId: "devops", es: "DevOps", en: "DevOps" },
  { id: "spec_sre", areaId: "devops", es: "SRE (Confiabilidad)", en: "SRE (Reliability)" },
  { id: "spec_platform", areaId: "devops", es: "Platform Engineering", en: "Platform Engineering" },
  { id: "spec_release", areaId: "devops", es: "Release & CI/CD", en: "Release & CI/CD" },
  { id: "spec_devopsmgmt", areaId: "devops", es: "Gestión de Infraestructura", en: "Infrastructure Management" },
  // cloud
  { id: "spec_cloudeng", areaId: "cloud", es: "Ingeniería Cloud", en: "Cloud Engineering" },
  { id: "spec_network", areaId: "cloud", es: "Redes", en: "Networking" },
  { id: "spec_sysadmin", areaId: "cloud", es: "Administración de Sistemas", en: "Systems Administration" },
  { id: "spec_dba", areaId: "cloud", es: "Bases de Datos", en: "Database Administration" },
  // security
  { id: "spec_secops", areaId: "security", es: "Operaciones de Seguridad (SecOps)", en: "Security Operations (SecOps)" },
  { id: "spec_offensive", areaId: "security", es: "Seguridad Ofensiva", en: "Offensive Security" },
  { id: "spec_grc", areaId: "security", es: "Gobierno, Riesgo y Cumplimiento", en: "Governance, Risk & Compliance" },
  { id: "spec_iam", areaId: "security", es: "Identidad y Accesos", en: "Identity & Access Management" },
  { id: "spec_secleadership", areaId: "security", es: "Liderazgo de Seguridad", en: "Security Leadership" },
  // ai
  { id: "spec_ml", areaId: "ai", es: "Machine Learning", en: "Machine Learning" },
  { id: "spec_nlp", areaId: "ai", es: "Procesamiento de Lenguaje Natural / IA Generativa", en: "NLP / Generative AI" },
  { id: "spec_cv", areaId: "ai", es: "Visión por Computador", en: "Computer Vision" },
  { id: "spec_mlops", areaId: "ai", es: "MLOps", en: "MLOps" },
  { id: "spec_research", areaId: "ai", es: "Investigación en IA", en: "AI Research" },
  // qa
  { id: "spec_manualqa", areaId: "qa", es: "Testing Manual", en: "Manual Testing" },
  { id: "spec_automation", areaId: "qa", es: "Automatización de Pruebas", en: "Test Automation" },
  { id: "spec_performance", areaId: "qa", es: "Pruebas de Rendimiento", en: "Performance Testing" },
  { id: "spec_qaleadership", areaId: "qa", es: "Liderazgo de QA", en: "QA Leadership" },
  // product
  { id: "spec_pm_product", areaId: "product", es: "Gestión de Producto", en: "Product Management" },
  { id: "spec_techpm", areaId: "product", es: "Producto Técnico", en: "Technical Product" },
  { id: "spec_productops", areaId: "product", es: "Operaciones de Producto", en: "Product Operations" },
  { id: "spec_growth", areaId: "product", es: "Growth", en: "Growth" },
  { id: "spec_productleadership", areaId: "product", es: "Liderazgo de Producto", en: "Product Leadership" },
  // ux
  { id: "spec_uxr", areaId: "ux", es: "Investigación UX", en: "UX Research" },
  { id: "spec_ui", areaId: "ux", es: "Diseño UI", en: "UI Design" },
  { id: "spec_productdesign", areaId: "ux", es: "Diseño de Producto", en: "Product Design" },
  { id: "spec_uxwriting", areaId: "ux", es: "UX Writing", en: "UX Writing" },
  { id: "spec_designsystems", areaId: "ux", es: "Sistemas de Diseño", en: "Design Systems" },
  { id: "spec_designleadership", areaId: "ux", es: "Liderazgo de Diseño", en: "Design Leadership" },
  // itsupport
  { id: "spec_helpdesk", areaId: "itsupport", es: "Mesa de Ayuda (Nivel 1)", en: "Help Desk (Level 1)" },
  { id: "spec_desktop", areaId: "itsupport", es: "Soporte de Escritorio (Nivel 2)", en: "Desktop Support (Level 2)" },
  { id: "spec_itspecialist", areaId: "itsupport", es: "Soporte Especializado (Nivel 3)", en: "Specialized Support (Level 3)" },
  { id: "spec_itops", areaId: "itsupport", es: "Operaciones IT", en: "IT Operations" },
  // architecture
  { id: "spec_solution", areaId: "architecture", es: "Arquitectura de Soluciones", en: "Solution Architecture" },
  { id: "spec_enterprise", areaId: "architecture", es: "Arquitectura Empresarial", en: "Enterprise Architecture" },
  { id: "spec_cloudarch", areaId: "architecture", es: "Arquitectura Cloud", en: "Cloud Architecture" },
  { id: "spec_dataarch", areaId: "architecture", es: "Arquitectura de Datos", en: "Data Architecture" },
  { id: "spec_techlead", areaId: "architecture", es: "Liderazgo Técnico", en: "Technical Leadership" },
  // pm
  { id: "spec_projectmgmt", areaId: "pm", es: "Gestión de Proyectos", en: "Project Management" },
  { id: "spec_programmgmt", areaId: "pm", es: "Gestión de Programas", en: "Program Management" },
  { id: "spec_agilecoach", areaId: "pm", es: "Agilidad", en: "Agile" },
  { id: "spec_pmo", areaId: "pm", es: "PMO", en: "PMO" },
  // leadership
  { id: "spec_engmgmt", areaId: "leadership", es: "Gestión de Ingeniería", en: "Engineering Management" },
  { id: "spec_execleadership", areaId: "leadership", es: "Liderazgo Ejecutivo", en: "Executive Leadership" }
];
