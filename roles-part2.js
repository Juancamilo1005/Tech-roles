// Cargos - Parte 2: QA/Testing, DevOps & SRE, Cloud & Infraestructura
ROLES = ROLES.concat([
  // ---------- QA ----------
  { id: "qa_lead", areaId: "qa", specialtyId: "spec_qaleadership", level: "manager", reportsTo: "director_engineering",
    es: { title: "QA Lead / Líder de Calidad",
      purpose: "Lidera la estrategia y el equipo de aseguramiento de calidad, garantizando que el software cumpla con los estándares esperados antes de llegar a los usuarios. Lo hace porque los errores detectados después del lanzamiento cuestan mucho más (en dinero, reputación y confianza) que los detectados antes, y alguien debe tener la responsabilidad explícita de prevenirlos. Su fin es que cada lanzamiento sea una decisión informada por evidencia de calidad, no una apuesta.",
      responsibilities: [
        "Define la estrategia y procesos de pruebas del equipo decidiendo qué se prueba manualmente y qué se automatiza, para maximizar la cobertura de calidad con los recursos disponibles.",
        "Lidera y desarrolla al equipo de QA asignando responsabilidades según fortalezas individuales, buscando un equipo capaz de cubrir tanto pruebas manuales como automatización.",
        "Prioriza qué se prueba según el riesgo e impacto de cada función, con el fin de enfocar el tiempo limitado del equipo en las áreas donde un error sería más costoso.",
        "Coordina con desarrollo la resolución de errores encontrados, negociando prioridades cuando hay tensión entre velocidad de entrega y calidad, buscando un balance sostenible entre ambas.",
        "Reporta métricas de calidad a otros líderes (errores en producción, cobertura de pruebas, tiempos de ciclo), para que la organización tome decisiones informadas sobre cuándo lanzar y cuándo esperar.",
        "Evalúa e implementa nuevas herramientas de testing comparando su costo de adopción contra el beneficio esperado, con el objetivo de mejorar la eficiencia del proceso de calidad sin agregar complejidad innecesaria."
      ] },
    en: { title: "QA Lead",
      purpose: "Leads the quality assurance strategy and team, ensuring software meets expected standards before reaching users. This matters because bugs found after launch cost far more (in money, reputation and trust) than those found beforehand, and someone must hold explicit responsibility for preventing them. Its purpose is for every release to be a decision informed by quality evidence, not a gamble.",
      responsibilities: [
        "Defines the team's testing strategy and processes by deciding what gets tested manually versus automated, to maximize quality coverage with the resources available.",
        "Leads and develops the QA team by assigning responsibilities based on individual strengths, aiming for a team capable of covering both manual testing and automation.",
        "Prioritizes what gets tested based on each feature's risk and impact, so the team's limited time focuses on the areas where a bug would be most costly.",
        "Coordinates with development on fixing found bugs, negotiating priorities when there's tension between delivery speed and quality, seeking a sustainable balance between both.",
        "Reports quality metrics to other leaders (production errors, test coverage, cycle times), so the organization makes informed decisions about when to launch and when to wait.",
        "Evaluates and implements new testing tools by comparing their adoption cost against expected benefit, with the goal of improving the quality process's efficiency without adding unnecessary complexity."
      ] },
    skillIds: ["qaconcept", "leadership_skill", "testautomation", "regressiontesting", "communication_skill", "kpi"] },
  { id: "qa_automation_engineer", areaId: "qa", specialtyId: "spec_automation", level: "individual-contributor", reportsTo: "qa_lead",
    es: { title: "Ingeniero de Automatización de Pruebas (QA Automation)",
      purpose: "Construye scripts y herramientas que prueban automáticamente el software, permitiendo detectar errores de forma rápida y constante en cada cambio de código. Lo hace porque probar manualmente cada función del sistema en cada lanzamiento se vuelve imposible a medida que un producto crece. Su fin es que el equipo pueda confiar en que el sistema sigue funcionando correctamente después de cada cambio, sin repetir pruebas manuales una y otra vez.",
      responsibilities: [
        "Diseña y mantiene scripts de pruebas automáticas cubriendo los flujos más críticos del sistema, para detectar rápidamente si un cambio reciente rompió algo que antes funcionaba.",
        "Integra las pruebas automáticas al proceso de CI/CD para que se ejecuten en cada cambio de código, con el fin de detectar errores minutos después de introducirlos, no días o semanas después.",
        "Identifica qué pruebas conviene automatizar según su frecuencia de ejecución y estabilidad, buscando el mayor retorno posible del tiempo invertido en automatización.",
        "Analiza los resultados de las pruebas y reporta fallas de forma clara y accionable, para que desarrollo pueda corregir el problema sin tener que reproducirlo desde cero.",
        "Mantiene y mejora los frameworks de automatización adaptándolos a cambios en el producto, con el objetivo de que las pruebas automáticas sigan siendo confiables y no se conviertan en una fuente de falsas alarmas.",
        "Colabora con desarrolladores para prevenir errores incorporando pruebas desde etapas tempranas del desarrollo, buscando detectar problemas antes de que lleguen siquiera a un ambiente de pruebas formal."
      ] },
    en: { title: "QA Automation Engineer",
      purpose: "Builds scripts and tools that automatically test software, enabling fast, consistent bug detection with every code change. This matters because manually testing every system feature on every release becomes impossible as a product grows. Its purpose is for the team to trust that the system keeps working correctly after every change, without repeating manual tests over and over.",
      responsibilities: [
        "Designs and maintains automated test scripts covering the system's most critical flows, to quickly detect whether a recent change broke something that used to work.",
        "Integrates automated tests into the CI/CD process so they run on every code change, in order to catch errors minutes after they're introduced, not days or weeks later.",
        "Identifies which tests are worth automating based on how often they run and how stable they are, aiming for the greatest possible return on time invested in automation.",
        "Analyzes test results and reports failures clearly and actionably, so development can fix the problem without having to reproduce it from scratch.",
        "Maintains and improves automation frameworks by adapting them to product changes, with the goal of keeping automated tests reliable and not turning them into a source of false alarms.",
        "Collaborates with developers to prevent bugs by incorporating tests from early development stages, aiming to catch problems before they even reach a formal test environment."
      ] },
    skillIds: ["selenium", "cypress", "jest", "testautomation", "cicd", "gitlabci", "javascript", "python", "criticalthinking_skill"] },
  { id: "qa_analyst", areaId: "qa", specialtyId: "spec_manualqa", level: "individual-contributor", reportsTo: "qa_lead",
    es: { title: "Analista de QA (Tester Manual)",
      purpose: "Prueba manualmente las funciones de una aplicación desde la perspectiva de un usuario real, para encontrar errores y comportamientos inesperados antes del lanzamiento. Lo hace porque, aunque la automatización cubre casos repetibles, un ser humano detecta problemas de usabilidad, contexto o sentido común que un script automático no puede evaluar. Su fin es que la experiencia real del usuario final se valide antes de que el producto llegue a sus manos.",
      responsibilities: [
        "Diseña casos de prueba a partir de los requerimientos, cubriendo tanto el uso esperado como escenarios límite poco comunes, para encontrar errores que un enfoque superficial pasaría por alto.",
        "Ejecuta pruebas manuales sobre nuevas funciones simulando cómo las usaría un usuario real, buscando detectar no solo errores técnicos sino también problemas de usabilidad o confusión.",
        "Documenta y reporta errores encontrados de forma clara, con pasos exactos para reproducirlos, para que desarrollo pueda corregirlos sin perder tiempo intentando entender qué pasó.",
        "Verifica que los errores corregidos ya no ocurran repitiendo las pruebas originales y casos relacionados, con el fin de confirmar que la corrección realmente resolvió el problema sin generar uno nuevo.",
        "Participa en la revisión de requerimientos para detectar ambigüedades antes de que se conviertan en errores de interpretación durante el desarrollo, buscando prevenir problemas antes de que se escriba una sola línea de código.",
        "Colabora con desarrollo y producto compartiendo hallazgos de forma constructiva, para que la calidad sea una responsabilidad compartida y no solo del equipo de QA."
      ] },
    en: { title: "QA Analyst (Manual Tester)",
      purpose: "Manually tests an application's features from a real user's perspective, to find bugs and unexpected behavior before launch. This matters because while automation covers repeatable cases, a human catches usability, context or common-sense issues an automated script can't evaluate. Its purpose is for the real end-user experience to be validated before the product reaches their hands.",
      responsibilities: [
        "Designs test cases based on requirements, covering both expected use and uncommon edge cases, to find bugs a superficial approach would miss.",
        "Executes manual tests on new features by simulating how a real user would use them, aiming to catch not just technical errors but also usability issues or confusion.",
        "Documents and reports found bugs clearly, with exact steps to reproduce them, so development can fix them without wasting time trying to figure out what happened.",
        "Verifies that fixed bugs no longer occur by re-running the original tests and related cases, in order to confirm the fix truly solved the problem without creating a new one.",
        "Participates in requirement reviews to spot ambiguities before they turn into interpretation errors during development, aiming to prevent problems before a single line of code is written.",
        "Collaborates with development and product by sharing findings constructively, so quality becomes a shared responsibility, not just the QA team's."
      ] },
    skillIds: ["bugdefect", "regressiontesting", "qaconcept", "criticalthinking_skill", "communication_skill", "jira"] },
  { id: "performance_test_engineer", areaId: "qa", specialtyId: "spec_performance", level: "individual-contributor", reportsTo: "qa_lead",
    es: { title: "Ingeniero de Pruebas de Rendimiento",
      purpose: "Comprueba que una aplicación siga funcionando rápido y de forma estable incluso cuando muchos usuarios la usan al mismo tiempo. Lo hace porque un sistema puede pasar todas las pruebas funcionales y aun así fallar catastróficamente bajo carga real, algo que solo se descubre probando deliberadamente ese escenario. Su fin es que la empresa conozca los límites reales de su sistema antes de que un pico de tráfico inesperado los revele de la peor forma posible.",
      responsibilities: [
        "Diseña y ejecuta pruebas de carga y estrés simulando distintos volúmenes de usuarios simultáneos, para conocer en qué punto exacto el sistema empieza a degradarse.",
        "Identifica cuellos de botella de rendimiento analizando qué componente específico (base de datos, servidor, red) limita la capacidad del sistema, con el fin de enfocar la optimización donde realmente importa.",
        "Simula escenarios de uso masivo antes de lanzamientos importantes (como una campaña de ventas), buscando evitar que el sistema colapse justo cuando más tráfico y más ingresos están en juego.",
        "Trabaja con desarrollo para optimizar el rendimiento detectado, explicando el problema con datos concretos, para que las correcciones se prioricen con la misma seriedad que un error funcional.",
        "Define métricas y umbrales aceptables de rendimiento (tiempo de respuesta, capacidad máxima) en conjunto con el negocio, con el objetivo de tener un criterio objetivo de cuándo el rendimiento es aceptable o no.",
        "Documenta resultados y recomendaciones de forma clara para equipos técnicos y no técnicos, para que las decisiones sobre inversión en infraestructura se tomen con evidencia real de capacidad."
      ] },
    en: { title: "Performance Test Engineer",
      purpose: "Verifies that an application keeps running fast and stable even when many users use it at the same time. This matters because a system can pass every functional test and still fail catastrophically under real load, something only discovered by deliberately testing that scenario. Its purpose is for the company to know its system's real limits before an unexpected traffic spike reveals them in the worst possible way.",
      responsibilities: [
        "Designs and executes load and stress tests simulating different volumes of simultaneous users, to know the exact point where the system starts to degrade.",
        "Identifies performance bottlenecks by analyzing which specific component (database, server, network) limits the system's capacity, in order to focus optimization where it truly matters.",
        "Simulates massive usage scenarios before major launches (like a sales campaign), aiming to prevent the system from collapsing right when the most traffic and revenue are at stake.",
        "Works with development to optimize identified performance issues, explaining the problem with concrete data, so fixes get prioritized with the same seriousness as a functional bug.",
        "Defines acceptable performance metrics and thresholds (response time, maximum capacity) together with the business, with the goal of having an objective criterion for when performance is acceptable or not.",
        "Documents results and recommendations clearly for both technical and non-technical teams, so decisions about infrastructure investment are made with real capacity evidence."
      ] },
    skillIds: ["loadtesting", "latency", "throughput", "scalability", "criticalthinking_skill"] },
  { id: "sdet", areaId: "qa", specialtyId: "spec_automation", level: "individual-contributor", reportsTo: "qa_lead",
    es: { title: "SDET (Software Development Engineer in Test)",
      purpose: "Combina habilidades de programación con enfoque de calidad, construyendo herramientas y frameworks de prueba robustos, no solo scripts sueltos de automatización. Lo hace porque, a medida que un producto crece, la automatización de pruebas se convierte en software propio que necesita buena arquitectura, igual que el producto que prueba. Su fin es que la infraestructura de pruebas escale junto con el producto sin volverse ella misma una fuente de problemas.",
      responsibilities: [
        "Diseña frameworks de automatización de pruebas escalables pensados para crecer junto al producto, para evitar que la infraestructura de pruebas se vuelva un cuello de botella cuando el sistema crezca.",
        "Programa herramientas internas para facilitar el testing (generadores de datos de prueba, simuladores de servicios), con el fin de que otros miembros del equipo prueben más rápido y con menos esfuerzo manual.",
        "Escribe pruebas unitarias y de integración junto a desarrollo, participando activamente en el proceso de construcción del software, no solo verificándolo al final.",
        "Integra pruebas dentro de los pipelines de CI/CD asegurando que se ejecuten de forma rápida y confiable, para que la calidad se verifique automáticamente en cada cambio sin frenar la velocidad de entrega.",
        "Analiza la cobertura de pruebas del sistema identificando áreas críticas sin protección adecuada, buscando dirigir el esfuerzo de pruebas hacia donde el riesgo real es mayor.",
        "Promueve buenas prácticas de calidad dentro del equipo de desarrollo, actuando como puente entre desarrollo y QA, con el objetivo de que la calidad sea una responsabilidad compartida desde el diseño del código."
      ] },
    en: { title: "SDET (Software Development Engineer in Test)",
      purpose: "Combines programming skills with a quality mindset, building robust testing tools and frameworks, not just standalone automation scripts. This matters because as a product grows, test automation becomes its own piece of software that needs good architecture, just like the product it tests. Its purpose is for the testing infrastructure to scale alongside the product without becoming a source of problems itself.",
      responsibilities: [
        "Designs scalable test automation frameworks built to grow alongside the product, to prevent the testing infrastructure from becoming a bottleneck as the system grows.",
        "Builds internal tools to facilitate testing (test data generators, service simulators), so other team members can test faster and with less manual effort.",
        "Writes unit and integration tests alongside development, actively participating in the software-building process, not just verifying it at the end.",
        "Integrates tests within CI/CD pipelines, ensuring they run fast and reliably, so quality is automatically verified on every change without slowing down delivery speed.",
        "Analyzes the system's test coverage by identifying critical areas without adequate protection, aiming to direct testing effort where the real risk is greatest.",
        "Promotes good quality practices within the development team, acting as a bridge between development and QA, with the goal of making quality a shared responsibility from the code's design stage."
      ] },
    skillIds: ["unittesting", "integrationtesting", "testautomation", "cicd", "java", "junit", "mockito", "python", "tdd"] },

  // ---------- DEVOPS ----------
  { id: "infra_devops_manager", areaId: "devops", specialtyId: "spec_devopsmgmt", level: "manager", reportsTo: "vp_engineering",
    es: { title: "Gerente de Infraestructura y DevOps",
      purpose: "Lidera los equipos de infraestructura, DevOps y confiabilidad, asegurando que los sistemas de la empresa estén disponibles, seguros y sean eficientes en costo. Lo hace porque la infraestructura tecnológica sostiene absolutamente todo el negocio digital, y sin una gestión centralizada, decisiones de infraestructura tomadas por separado generan riesgos de seguridad, costos descontrolados o caídas evitables. Su fin es que el negocio pueda operar y crecer sin que la infraestructura sea nunca el factor que lo limite.",
      responsibilities: [
        "Lidera a los equipos de DevOps, SRE, Cloud y Bases de Datos alineando sus prioridades individuales con los objetivos generales de disponibilidad y eficiencia, para que trabajen como un solo sistema coordinado.",
        "Define la estrategia de infraestructura y automatización decidiendo qué procesos manuales conviene automatizar primero, con el fin de reducir errores humanos y liberar tiempo del equipo para trabajo de mayor valor.",
        "Supervisa la disponibilidad y confiabilidad de los sistemas en producción revisando métricas clave regularmente, buscando detectar tendencias preocupantes antes de que se conviertan en incidentes graves.",
        "Gestiona el presupuesto de infraestructura y servicios en la nube negociando con proveedores y optimizando el uso de recursos, para maximizar la capacidad tecnológica disponible con el presupuesto asignado.",
        "Establece estándares de seguridad para la infraestructura en colaboración con el equipo de seguridad, con el objetivo de que la protección de los sistemas no dependa de la buena voluntad individual sino de procesos definidos.",
        "Coordina la gestión de incidentes críticos asegurando que existan procesos y responsables claros, para minimizar el tiempo que un sistema crítico permanece caído cuando algo falla."
      ] },
    en: { title: "Infrastructure & DevOps Manager",
      purpose: "Leads the infrastructure, DevOps and reliability teams, ensuring the company's systems are available, secure and cost-efficient. This matters because technology infrastructure underpins the entire digital business, and without centralized management, infrastructure decisions made separately create security risks, uncontrolled costs or avoidable outages. Its purpose is for the business to operate and grow without infrastructure ever being the limiting factor.",
      responsibilities: [
        "Leads the DevOps, SRE, Cloud and Database teams by aligning their individual priorities with overall availability and efficiency goals, so they work as one coordinated system.",
        "Defines the infrastructure and automation strategy by deciding which manual processes are worth automating first, in order to reduce human error and free up team time for higher-value work.",
        "Oversees availability and reliability of production systems by regularly reviewing key metrics, aiming to catch worrying trends before they become serious incidents.",
        "Manages the infrastructure and cloud services budget by negotiating with vendors and optimizing resource usage, to maximize available technology capacity within the assigned budget.",
        "Establishes security standards for infrastructure in collaboration with the security team, with the goal of ensuring system protection doesn't depend on individual goodwill but on defined processes.",
        "Coordinates management of critical incidents by ensuring clear processes and owners exist, to minimize how long a critical system stays down when something fails."
      ] },
    skillIds: ["leadership_skill", "cloud", "incidentmgmt", "kpi", "sla_slo_sli", "datadog_newrelic", "communication_skill"] },
  { id: "devops_engineer", areaId: "devops", specialtyId: "spec_devopseng", level: "individual-contributor", reportsTo: "infra_devops_manager",
    es: { title: "Ingeniero DevOps",
      purpose: "Automatiza y agiliza el proceso de construir, probar y publicar software, uniendo el trabajo de desarrollo y de operaciones que tradicionalmente estaban separados. Lo hace porque cuando desarrollo y operaciones trabajan de forma aislada, publicar software se vuelve lento, arriesgado y lleno de fricciones evitables entre ambos equipos. Su fin es que llevar código nuevo desde el computador de un desarrollador hasta producción sea rápido, confiable y repetible.",
      responsibilities: [
        "Construye y mantiene pipelines de CI/CD automatizando pruebas y despliegues, para que cada cambio de código pase por un proceso confiable y repetible en vez de pasos manuales propensos a error.",
        "Automatiza la creación de infraestructura (IaC) describiendo servidores y recursos como código versionado, con el fin de que la infraestructura se pueda reproducir exactamente igual en cualquier momento.",
        "Configura y mantiene contenedores y orquestadores (Docker, Kubernetes) asegurando que las aplicaciones se desplieguen de forma consistente, buscando eliminar el problema de 'en mi máquina funciona'.",
        "Colabora con desarrollo para mejorar la velocidad de entrega identificando pasos manuales o lentos en el proceso actual, con el objetivo de reducir el tiempo entre escribir código y verlo funcionando en producción.",
        "Monitorea el estado de los sistemas en producción configurando alertas tempranas, para detectar problemas antes de que los usuarios los noten.",
        "Documenta procesos de despliegue de forma clara y accesible, buscando que cualquier persona del equipo pueda publicar o revertir una versión sin depender de una sola persona que 'sabe cómo se hace'."
      ] },
    en: { title: "DevOps Engineer",
      purpose: "Automates and streamlines the process of building, testing and releasing software, bridging development and operations work that were traditionally separate. This matters because when development and operations work in isolation, releasing software becomes slow, risky and full of avoidable friction between both teams. Its purpose is for new code to travel from a developer's computer to production quickly, reliably and repeatably.",
      responsibilities: [
        "Builds and maintains CI/CD pipelines by automating tests and deployments, so every code change goes through a reliable, repeatable process instead of error-prone manual steps.",
        "Automates infrastructure creation (IaC) by describing servers and resources as versioned code, so infrastructure can be reproduced exactly the same at any time.",
        "Configures and maintains containers and orchestrators (Docker, Kubernetes), ensuring applications deploy consistently, aiming to eliminate the 'it works on my machine' problem.",
        "Collaborates with development to improve delivery speed by identifying manual or slow steps in the current process, with the goal of reducing the time between writing code and seeing it running in production.",
        "Monitors the state of production systems by configuring early alerts, to detect problems before users notice them.",
        "Documents deployment processes clearly and accessibly, aiming for anyone on the team to be able to release or roll back a version without depending on a single person who 'knows how it's done'."
      ] },
    skillIds: ["docker", "kubernetes", "cicd", "terraform", "iac", "linux", "jenkins", "githubactions", "gitlabci", "helm"] },
  { id: "sre", areaId: "devops", specialtyId: "spec_sre", level: "individual-contributor", reportsTo: "infra_devops_manager",
    es: { title: "Site Reliability Engineer (SRE)",
      purpose: "Asegura que los sistemas en producción sean confiables, escalables y se recuperen rápido ante fallas, aplicando principios de ingeniería de software a los problemas de operaciones. Lo hace porque mantener sistemas 'a mano' mediante intervención manual constante no escala cuando el número de sistemas y su complejidad crecen. Su fin es que la confiabilidad del sistema sea el resultado de buena ingeniería y automatización, no de que alguien esté siempre vigilando y reaccionando manualmente.",
      responsibilities: [
        "Define y monitorea objetivos de confiabilidad (SLOs) acordados con el negocio, para tener un criterio objetivo y compartido de qué tan confiable debe ser un sistema, en vez de una expectativa implícita y ambigua.",
        "Automatiza tareas operativas repetitivas que antes requerían intervención manual, con el fin de reducir errores humanos y liberar tiempo del equipo para mejoras estructurales en vez de apagar incendios.",
        "Responde e investiga incidentes en producción siguiendo un proceso claro de diagnóstico, buscando restaurar el servicio lo más rápido posible mientras se entiende la causa real del problema.",
        "Realiza análisis posteriores a incidentes (post-mortems) sin buscar culpables individuales, con el objetivo de entender la causa raíz sistémica y evitar que el mismo incidente se repita.",
        "Mejora la observabilidad de los sistemas agregando métricas, registros y trazas donde faltan, para que la próxima vez que algo falle, el equipo pueda diagnosticarlo rápido en vez de investigar a ciegas.",
        "Diseña sistemas para que fallen de forma segura (degradación controlada en vez de caída total), buscando que una falla parcial no se convierta en una caída completa del sistema."
      ] },
    en: { title: "Site Reliability Engineer (SRE)",
      purpose: "Ensures production systems are reliable, scalable and recover quickly from failures, applying software engineering principles to operations problems. This matters because keeping systems running 'by hand' through constant manual intervention doesn't scale as the number of systems and their complexity grow. Its purpose is for system reliability to be the result of good engineering and automation, not of someone constantly watching and reacting manually.",
      responsibilities: [
        "Defines and monitors reliability objectives (SLOs) agreed upon with the business, to have an objective, shared criterion for how reliable a system should be, instead of an implicit, ambiguous expectation.",
        "Automates repetitive operational tasks that used to require manual intervention, in order to reduce human error and free up team time for structural improvements instead of firefighting.",
        "Responds to and investigates production incidents following a clear diagnostic process, aiming to restore service as fast as possible while understanding the problem's real cause.",
        "Conducts post-incident analyses (post-mortems) without seeking individual blame, with the goal of understanding the systemic root cause and preventing the same incident from happening again.",
        "Improves systems observability by adding metrics, logs and traces where they're missing, so the next time something fails, the team can diagnose it quickly instead of investigating blindly.",
        "Designs systems to fail safely (controlled degradation instead of total outage), aiming for a partial failure to not turn into a complete system outage."
      ] },
    skillIds: ["sla_slo_sli", "observability", "monitoring", "incidentmgmt", "oncall", "chaosengineering", "kubernetes", "prometheus", "grafana", "pagerduty", "autoscaling"] },
  { id: "platform_engineer", areaId: "devops", specialtyId: "spec_platform", level: "individual-contributor", reportsTo: "infra_devops_manager",
    es: { title: "Platform Engineer",
      purpose: "Construye herramientas y plataformas internas que facilitan a los equipos de desarrollo trabajar de forma más rápida, estandarizada y autónoma. Lo hace porque, sin una plataforma interna común, cada equipo de desarrollo termina resolviendo por su cuenta los mismos problemas de infraestructura, desperdiciando tiempo y generando inconsistencias. Su fin es que los desarrolladores se enfoquen en construir funciones de negocio, no en resolver infraestructura una y otra vez.",
      responsibilities: [
        "Diseña plataformas internas de autoservicio para desarrolladores, permitiendo que ellos mismos aprovisionen lo que necesitan sin depender de tickets manuales a otro equipo, para acelerar su velocidad de trabajo.",
        "Estandariza herramientas y procesos de desarrollo entre equipos definiendo un camino recomendado y bien soportado, buscando reducir la cantidad de formas distintas de resolver el mismo problema dentro de la empresa.",
        "Mantiene la infraestructura como código reutilizable empaquetando patrones comunes, con el fin de que crear un nuevo servicio siga buenas prácticas desde el primer día sin que cada equipo las reinvente.",
        "Mejora la experiencia del desarrollador (developer experience) identificando y eliminando fricciones comunes del día a día, buscando que trabajar dentro de la plataforma se sienta simple y agradable.",
        "Documenta y capacita a los equipos en el uso de la plataforma, con el objetivo de que la adopción de las herramientas internas sea alta y no dependa de ayuda personalizada constante.",
        "Automatiza tareas repetitivas de infraestructura que antes consumían tiempo valioso de los equipos de desarrollo, para que ese tiempo se redirija a construir valor para el negocio."
      ] },
    en: { title: "Platform Engineer",
      purpose: "Builds internal tools and platforms that help development teams work faster, in a standardized and self-sufficient way. This matters because without a common internal platform, each development team ends up solving the same infrastructure problems on its own, wasting time and creating inconsistencies. Its purpose is for developers to focus on building business features, not on solving infrastructure over and over.",
      responsibilities: [
        "Designs internal self-service platforms for developers, letting them provision what they need themselves without depending on manual tickets to another team, to speed up their work.",
        "Standardizes development tools and processes across teams by defining a recommended, well-supported path, aiming to reduce the number of different ways the same problem gets solved within the company.",
        "Maintains reusable infrastructure as code by packaging common patterns, so creating a new service follows good practices from day one without every team reinventing them.",
        "Improves developer experience by identifying and removing common day-to-day friction, aiming for working within the platform to feel simple and pleasant.",
        "Documents and trains teams on using the platform, with the goal of high adoption of internal tools that doesn't depend on constant one-on-one help.",
        "Automates repetitive infrastructure tasks that used to consume valuable development team time, so that time is redirected toward building business value."
      ] },
    skillIds: ["iac", "terraform", "kubernetes", "docker", "helm", "cicd", "scalability"] },
  { id: "release_engineer", areaId: "devops", specialtyId: "spec_release", level: "individual-contributor", reportsTo: "infra_devops_manager",
    es: { title: "Ingeniero de Release / CI-CD",
      purpose: "Gestiona y optimiza el proceso mediante el cual el código nuevo pasa de estar escrito a estar disponible para los usuarios de forma segura. Lo hace porque el momento de publicar una nueva versión es uno de los de mayor riesgo en el ciclo de vida del software, y sin un proceso bien diseñado, cada lanzamiento se vuelve una fuente de estrés e incidentes evitables. Su fin es que publicar software nuevo sea un evento rutinario y de bajo riesgo, no una excepción tensa.",
      responsibilities: [
        "Diseña y mantiene los pipelines de integración y entrega continua ajustándolos a las necesidades específicas de cada equipo, para que el proceso de publicación sea rápido sin sacrificar seguridad.",
        "Coordina los calendarios y procesos de lanzamiento de versiones comunicando con anticipación a los equipos afectados, con el fin de evitar publicaciones sorpresa que generen conflictos o interrupciones inesperadas.",
        "Implementa estrategias de despliegue seguras (blue-green, canary) que permiten publicar cambios de forma gradual y reversible, buscando limitar el impacto de un posible error a la menor cantidad de usuarios posible.",
        "Automatiza pasos manuales del proceso de publicación identificando dónde ocurren más errores humanos, con el objetivo de hacer que cada lanzamiento sea repetible y predecible.",
        "Detecta y resuelve fallas en los pipelines de CI/CD priorizando su corrección, ya que un pipeline roto detiene la entrega de todo el equipo hasta que se soluciona.",
        "Documenta el proceso de release para otros equipos, buscando que cualquier persona autorizada pueda seguir el proceso de publicación sin depender de conocimiento no escrito de una sola persona."
      ] },
    en: { title: "Release Engineer",
      purpose: "Manages and optimizes the process by which new code goes from being written to being safely available to users. This matters because the moment of releasing a new version is one of the riskiest points in software's lifecycle, and without a well-designed process, every release becomes a source of stress and avoidable incidents. Its purpose is for releasing new software to be a routine, low-risk event, not a tense exception.",
      responsibilities: [
        "Designs and maintains continuous integration and delivery pipelines, adjusting them to each team's specific needs, so the release process is fast without sacrificing safety.",
        "Coordinates release calendars and version release processes by communicating in advance with affected teams, to avoid surprise releases that cause conflicts or unexpected disruptions.",
        "Implements safe deployment strategies (blue-green, canary) that allow changes to be released gradually and reversibly, aiming to limit the impact of a possible error to as few users as possible.",
        "Automates manual steps in the release process by identifying where most human errors occur, with the goal of making every release repeatable and predictable.",
        "Detects and resolves failures in CI/CD pipelines, prioritizing their fix, since a broken pipeline halts delivery for the whole team until it's solved.",
        "Documents the release process for other teams, aiming for any authorized person to be able to follow the release process without depending on one person's unwritten knowledge."
      ] },
    skillIds: ["cicd", "bluegreen", "canary", "rollback", "jenkins", "githubactions", "circleci", "git"] },

  // ---------- CLOUD ----------
  { id: "cloud_engineer", areaId: "cloud", specialtyId: "spec_cloudeng", level: "individual-contributor", reportsTo: "infra_devops_manager",
    es: { title: "Ingeniero Cloud",
      purpose: "Construye, configura y mantiene la infraestructura de una empresa dentro de proveedores de nube como AWS, Azure o GCP. Lo hace porque la infraestructura en la nube, aunque flexible, requiere configuración experta para ser segura, eficiente en costo y confiable; mal configurada puede ser tan riesgosa como un servidor físico mal mantenido. Su fin es que la empresa aproveche la flexibilidad de la nube sin sacrificar seguridad ni control de costos.",
      responsibilities: [
        "Configura y mantiene servicios en la nube (cómputo, almacenamiento, redes) siguiendo las mejores prácticas del proveedor, para asegurar que la infraestructura sea estable y esté bien configurada desde el inicio.",
        "Implementa infraestructura como código en vez de configurar recursos manualmente, con el fin de que los entornos sean reproducibles y los cambios queden documentados automáticamente.",
        "Optimiza costos de los servicios en la nube revisando periódicamente el uso real contra lo aprovisionado, buscando eliminar gasto en recursos que no se están utilizando eficientemente.",
        "Configura redes, seguridad y permisos dentro de la nube aplicando el principio de menor privilegio, para reducir la superficie de ataque en caso de que una credencial se vea comprometida.",
        "Monitorea el rendimiento de los recursos en la nube ajustando su capacidad según la demanda real, con el objetivo de balancear rendimiento y costo de forma continua.",
        "Apoya migraciones de sistemas hacia la nube planificando cada etapa cuidadosamente, buscando minimizar el riesgo de interrupciones durante la transición desde infraestructura tradicional."
      ] },
    en: { title: "Cloud Engineer",
      purpose: "Builds, configures and maintains a company's infrastructure within cloud providers like AWS, Azure or GCP. This matters because cloud infrastructure, while flexible, requires expert configuration to be secure, cost-efficient and reliable; poorly configured, it can be as risky as a poorly maintained physical server. Its purpose is for the company to take advantage of the cloud's flexibility without sacrificing security or cost control.",
      responsibilities: [
        "Configures and maintains cloud services (compute, storage, networking) following the provider's best practices, to ensure infrastructure is stable and well-configured from the start.",
        "Implements infrastructure as code instead of manually configuring resources, so environments are reproducible and changes are automatically documented.",
        "Optimizes cloud service costs by periodically reviewing actual usage against what's provisioned, aiming to eliminate spending on resources that aren't being used efficiently.",
        "Configures networking, security and permissions within the cloud by applying the principle of least privilege, to reduce the attack surface in case a credential is compromised.",
        "Monitors cloud resource performance by adjusting capacity based on real demand, with the goal of continuously balancing performance and cost.",
        "Supports system migrations to the cloud by carefully planning each stage, aiming to minimize the risk of disruptions during the transition from traditional infrastructure."
      ] },
    skillIds: ["aws", "azure", "gcp", "terraform", "iac", "vm", "loadbalancer"] },
  { id: "network_engineer", areaId: "cloud", specialtyId: "spec_network", level: "individual-contributor", reportsTo: "infra_devops_manager",
    es: { title: "Ingeniero de Redes",
      purpose: "Diseña, implementa y mantiene las redes que conectan los sistemas, oficinas y usuarios de una organización de forma segura y eficiente. Lo hace porque, sin una red bien diseñada, ni los sistemas internos ni los usuarios pueden comunicarse de forma confiable, y una red mal asegurada es una de las puertas de entrada más comunes para ataques. Su fin es que la información viaje de forma rápida, estable y segura entre todos los puntos que la necesitan.",
      responsibilities: [
        "Diseña y configura redes internas y de datos considerando el crecimiento futuro de la organización, para evitar rediseños costosos cuando la empresa aumenta de tamaño.",
        "Configura firewalls, VPNs y otros equipos de red definiendo reglas claras de qué tráfico se permite y cuál se bloquea, con el fin de reducir la superficie de ataque de la red.",
        "Monitorea el rendimiento y disponibilidad de la red detectando degradaciones antes de que se conviertan en cortes totales, buscando anticiparse a problemas de conectividad.",
        "Diagnostica y resuelve problemas de conectividad usando herramientas especializadas de análisis de tráfico, para restaurar la comunicación lo más rápido posible cuando algo falla.",
        "Implementa medidas de seguridad de red como segmentación y control de acceso, con el objetivo de que un atacante que logre entrar a una parte de la red no pueda moverse libremente por el resto.",
        "Documenta la topología de red de la empresa manteniendo diagramas actualizados, para que cualquier cambio futuro se planifique con conocimiento real de cómo está construida la red actual."
      ] },
    en: { title: "Network Engineer",
      purpose: "Designs, implements and maintains the networks that connect an organization's systems, offices and users securely and efficiently. This matters because without a well-designed network, neither internal systems nor users can communicate reliably, and a poorly secured network is one of the most common entry points for attacks. Its purpose is for information to travel fast, stable and securely between every point that needs it.",
      responsibilities: [
        "Designs and configures internal and data networks considering the organization's future growth, to avoid costly redesigns as the company grows.",
        "Configures firewalls, VPNs and other network equipment by defining clear rules for what traffic is allowed and what's blocked, in order to reduce the network's attack surface.",
        "Monitors network performance and availability by detecting degradation before it becomes a total outage, aiming to stay ahead of connectivity problems.",
        "Diagnoses and resolves connectivity issues using specialized traffic analysis tools, to restore communication as fast as possible when something fails.",
        "Implements network security measures like segmentation and access control, with the goal that an attacker who gets into one part of the network can't move freely through the rest.",
        "Documents the company's network topology by keeping diagrams up to date, so any future change is planned with real knowledge of how the current network is built."
      ] },
    skillIds: ["firewall", "vpn", "dns", "cdn", "loadbalancer", "wireshark", "problemsolving_skill"] },
  { id: "sysadmin", areaId: "cloud", specialtyId: "spec_sysadmin", level: "individual-contributor", reportsTo: "infra_devops_manager",
    es: { title: "Administrador de Sistemas (SysAdmin)",
      purpose: "Instala, configura y mantiene los servidores y sistemas operativos que dan soporte a las aplicaciones de una empresa. Lo hace porque, aunque muchas tareas de infraestructura se automatizan hoy, siguen existiendo servidores y sistemas que requieren administración, actualización y cuidado directo. Su fin es que los sistemas base sobre los que corre todo lo demás estén siempre disponibles, actualizados y protegidos.",
      responsibilities: [
        "Instala y configura servidores y sistemas operativos siguiendo estándares de seguridad y rendimiento, para que cada nuevo servidor parta de una base confiable y consistente.",
        "Administra usuarios, permisos y accesos a los sistemas aplicando el principio de menor privilegio, con el fin de que cada persona tenga acceso solo a lo que realmente necesita.",
        "Aplica actualizaciones y parches de seguridad de forma regular y planificada, buscando cerrar vulnerabilidades conocidas antes de que puedan ser explotadas por un atacante.",
        "Monitorea el uso de recursos de los servidores (CPU, memoria, disco) detectando tendencias que podrían anticipar una falla, para actuar antes de que un servidor colapse por falta de capacidad.",
        "Realiza y verifica copias de seguridad (backups) probando periódicamente que realmente se puedan restaurar, con el objetivo de que la empresa nunca pierda información crítica de forma irreversible.",
        "Resuelve incidentes técnicos en los sistemas diagnosticando la causa raíz, no solo el síntoma visible, para evitar que el mismo problema se repita poco tiempo después."
      ] },
    en: { title: "Systems Administrator (SysAdmin)",
      purpose: "Installs, configures and maintains the servers and operating systems that support a company's applications. This matters because although many infrastructure tasks are automated today, servers and systems still exist that require direct administration, updates and care. Its purpose is for the base systems everything else runs on to always be available, updated and protected.",
      responsibilities: [
        "Installs and configures servers and operating systems following security and performance standards, so every new server starts from a reliable, consistent baseline.",
        "Manages users, permissions and access to systems by applying the principle of least privilege, so each person has access only to what they truly need.",
        "Applies security updates and patches regularly and on a planned schedule, aiming to close known vulnerabilities before they can be exploited by an attacker.",
        "Monitors server resource usage (CPU, memory, disk) by detecting trends that could anticipate a failure, to act before a server collapses due to lack of capacity.",
        "Performs and verifies backups by periodically testing that they can actually be restored, with the goal of the company never irreversibly losing critical information.",
        "Resolves technical incidents on systems by diagnosing the root cause, not just the visible symptom, to prevent the same problem from recurring shortly after."
      ] },
    skillIds: ["linux", "vm", "monitoring", "bash", "problemsolving_skill"] },
  { id: "dba", areaId: "cloud", specialtyId: "spec_dba", level: "individual-contributor", reportsTo: "infra_devops_manager",
    es: { title: "Administrador de Bases de Datos (DBA)",
      purpose: "Asegura que las bases de datos de una empresa funcionen de forma rápida, segura y confiable, protegiendo uno de los activos más valiosos de cualquier organización: su información. Lo hace porque una base de datos lenta afecta a toda aplicación que dependa de ella, y una base de datos mal protegida o sin respaldo pone en riesgo la continuidad completa del negocio. Su fin es que los datos estén siempre disponibles, correctos y recuperables ante cualquier eventualidad.",
      responsibilities: [
        "Instala, configura y mantiene sistemas de bases de datos aplicando configuraciones de seguridad y rendimiento recomendadas, para que la base de datos parta de una configuración sólida.",
        "Optimiza el rendimiento de las consultas y bases de datos identificando consultas lentas y ajustando índices, con el fin de que las aplicaciones que dependen de esos datos respondan rápido.",
        "Configura copias de seguridad y planes de recuperación ante desastres probándolos periódicamente, buscando garantizar que los datos se puedan recuperar incluso ante una falla catastrófica.",
        "Gestiona permisos y seguridad de acceso a los datos limitando quién puede ver o modificar información sensible, con el objetivo de proteger la confidencialidad de los datos de clientes y del negocio.",
        "Monitorea el uso y la salud de las bases de datos anticipando problemas de capacidad o rendimiento, para actuar antes de que afecten a los usuarios finales.",
        "Apoya a desarrolladores en el diseño eficiente de datos revisando la estructura de nuevas tablas y consultas, buscando prevenir problemas de rendimiento antes de que el sistema esté en producción."
      ] },
    en: { title: "Database Administrator (DBA)",
      purpose: "Ensures a company's databases run fast, securely and reliably, protecting one of any organization's most valuable assets: its information. This matters because a slow database affects every application that depends on it, and a poorly protected or unbacked-up database puts the entire business's continuity at risk. Its purpose is for data to always be available, correct and recoverable in any eventuality.",
      responsibilities: [
        "Installs, configures and maintains database systems by applying recommended security and performance configurations, so the database starts from a solid setup.",
        "Optimizes query and database performance by identifying slow queries and adjusting indexes, so applications depending on that data respond quickly.",
        "Configures backups and disaster recovery plans, testing them periodically, aiming to guarantee data can be recovered even after a catastrophic failure.",
        "Manages data access permissions and security by limiting who can view or modify sensitive information, with the goal of protecting the confidentiality of customer and business data.",
        "Monitors database usage and health by anticipating capacity or performance problems, to act before they affect end users.",
        "Supports developers in efficient data design by reviewing the structure of new tables and queries, aiming to prevent performance problems before the system is in production."
      ] },
    skillIds: ["mysql", "postgresql", "sqlserver", "sql", "orm", "monitoring"] }
]);
window.ROLES = ROLES;
