// Cargos - Parte 1: Liderazgo Tecnológico, Desarrollo de Software, Arquitectura
var ROLES = window.ROLES || [];
ROLES = ROLES.concat([
  // ---------- LEADERSHIP ----------
  { id: "cto", areaId: "leadership", specialtyId: "spec_execleadership", level: "executive", reportsTo: null,
    es: { title: "Chief Technology Officer (CTO)",
      purpose: "Define y lidera la visión y estrategia tecnológica de toda la organización, decidiendo qué tecnologías, plataformas y arquitecturas usará la empresa a largo plazo. Lo hace porque la tecnología ya no es solo un área de soporte, sino uno de los principales motores de crecimiento, eficiencia y ventaja competitiva de casi cualquier negocio moderno. Su fin último es que las decisiones tecnológicas de hoy sostengan el crecimiento del negocio durante los próximos años, en vez de convertirse en una limitación futura.",
      responsibilities: [
        "Define la estrategia tecnológica a largo plazo de la empresa, analizando tendencias del mercado y capacidades internas, con el fin de que la tecnología sea una ventaja competitiva sostenible y no solo un costo operativo.",
        "Lidera y desarrolla a los líderes de tecnología (VPs, Directores) a través de mentoría y delegación de responsabilidades, para construir una organización de tecnología capaz de escalar sin depender de una sola persona.",
        "Toma decisiones clave sobre arquitectura, plataformas y proveedores tecnológicos evaluando riesgo, costo y capacidad de crecimiento, buscando que la infraestructura elegida soporte el negocio varios años sin una reestructuración costosa.",
        "Gestiona el presupuesto de tecnología priorizando inversiones según su impacto esperado en el negocio, para asegurar que cada dólar invertido en tecnología genere valor medible.",
        "Evalúa riesgos tecnológicos y de ciberseguridad a nivel organizacional junto al CISO y otros líderes, con el objetivo de anticipar amenazas antes de que se conviertan en incidentes costosos.",
        "Representa a tecnología ante la junta directiva y otras áreas del negocio, traduciendo conceptos técnicos complejos en implicaciones de negocio comprensibles, para que decisiones estratégicas cuenten con contexto técnico real.",
        "Impulsa la innovación y la adopción de nuevas tecnologías evaluando su madurez y aplicabilidad real al negocio, evitando adoptar tendencias solo por moda y enfocándose en las que generan valor concreto."
      ] },
    en: { title: "Chief Technology Officer (CTO)",
      purpose: "Defines and leads the organization's overall technology vision and strategy, deciding which technologies, platforms and architectures the company will rely on long term. This matters because technology is no longer just a support function but one of the main drivers of growth, efficiency and competitive advantage for almost any modern business. The ultimate goal is for today's technology decisions to sustain the business's growth for years to come, instead of becoming a future limitation.",
      responsibilities: [
        "Defines the company's long-term technology strategy by analyzing market trends and internal capabilities, so that technology becomes a sustainable competitive advantage rather than just an operating cost.",
        "Leads and develops technology leaders (VPs, Directors) through mentorship and delegated responsibility, in order to build a technology organization able to scale without depending on a single person.",
        "Makes key decisions on architecture, platforms and technology vendors by weighing risk, cost and growth capacity, aiming for the chosen infrastructure to support the business for years without a costly overhaul.",
        "Manages the technology budget by prioritizing investments based on their expected business impact, to ensure every dollar spent on technology generates measurable value.",
        "Assesses technology and cybersecurity risks at an organizational level together with the CISO and other leaders, with the goal of anticipating threats before they become costly incidents.",
        "Represents technology to the board and other business areas, translating complex technical concepts into understandable business implications, so strategic decisions are made with real technical context.",
        "Drives innovation and the adoption of new technologies by evaluating their maturity and real applicability to the business, avoiding adopting trends just because they're fashionable and focusing on those that generate concrete value."
      ] },
    skillIds: ["leadership_skill", "communication_skill", "resultsorientation_skill", "criticalthinking_skill", "cloud", "scalability", "kpi", "roadmap", "stakeholder"] },
  { id: "vp_engineering", areaId: "leadership", specialtyId: "spec_execleadership", level: "executive", reportsTo: "cto",
    es: { title: "VP of Engineering",
      purpose: "Lidera toda la organización de ingeniería, asegurando que los equipos de desarrollo entreguen software de calidad de forma eficiente, predecible y sostenible en el tiempo. Lo hace porque, a medida que una empresa de tecnología crece, coordinar a decenas o cientos de ingenieros deja de ser algo que una sola persona técnica pueda hacer sin una estructura clara de equipos y procesos. Busca que la organización de ingeniería escale en tamaño sin perder velocidad ni calidad de entrega.",
      responsibilities: [
        "Define la estructura y los procesos de los equipos de ingeniería (cómo se organizan, cómo priorizan, cómo se comunican), para que la organización pueda crecer en número de personas sin volverse caótica.",
        "Supervisa a los Directores y Engineering Managers dando dirección estratégica y revisando resultados clave, con el fin de mantener consistencia técnica y de gestión entre los distintos equipos.",
        "Alinea la ejecución técnica diaria con la estrategia definida por el CTO y el negocio, traduciendo objetivos generales en planes concretos para los equipos, para que el trabajo técnico avance en la dirección correcta.",
        "Gestiona la contratación y retención de talento técnico definiendo perfiles necesarios y mejorando la experiencia de trabajo del equipo, buscando construir una organización estable y con las capacidades que el negocio necesitará.",
        "Establece estándares de calidad, arquitectura y buenas prácticas comunes entre equipos, para evitar que cada equipo resuelva los mismos problemas de forma distinta y así reducir la deuda técnica acumulada.",
        "Reporta avances y riesgos técnicos al CTO de forma clara y con suficiente antelación, para que la organización pueda anticipar y mitigar problemas antes de que afecten al negocio."
      ] },
    en: { title: "VP of Engineering",
      purpose: "Leads the entire engineering organization, ensuring development teams deliver quality software efficiently, predictably and sustainably over time. This is needed because as a technology company grows, coordinating dozens or hundreds of engineers stops being something a single technical person can do without a clear structure of teams and processes. The goal is for the engineering organization to scale in size without losing delivery speed or quality.",
      responsibilities: [
        "Defines the structure and processes of engineering teams (how they're organized, how they prioritize, how they communicate), so the organization can grow in headcount without becoming chaotic.",
        "Oversees Directors and Engineering Managers by providing strategic direction and reviewing key results, in order to maintain technical and management consistency across different teams.",
        "Aligns day-to-day technical execution with the strategy set by the CTO and the business, translating general objectives into concrete plans for teams, so technical work moves in the right direction.",
        "Manages hiring and retention of technical talent by defining needed profiles and improving the team's work experience, aiming to build a stable organization with the capabilities the business will need.",
        "Establishes common quality, architecture and best-practice standards across teams, to prevent each team from solving the same problems differently and thereby reduce accumulated technical debt.",
        "Reports technical progress and risks to the CTO clearly and with enough lead time, so the organization can anticipate and mitigate problems before they affect the business."
      ] },
    skillIds: ["leadership_skill", "communication_skill", "mentoring_skill", "kpi", "agile", "scalability", "roadmap"] },
  { id: "director_engineering", areaId: "leadership", specialtyId: "spec_engmgmt", level: "manager", reportsTo: "vp_engineering",
    es: { title: "Director of Engineering",
      purpose: "Dirige a varios equipos de ingeniería agrupados a través de sus Engineering Managers, garantizando la ejecución técnica correcta y el desarrollo profesional de los líderes a su cargo. Lo hace porque un VP of Engineering no puede supervisar directamente a decenas de equipos individuales, así que se necesita un nivel intermedio de liderazgo que combine cercanía táctica con visión más amplia. Su fin es que cada grupo de equipos bajo su cargo cumpla sus objetivos técnicos sin perder alineación con la estrategia general.",
      responsibilities: [
        "Supervisa a varios Engineering Managers y sus equipos revisando su desempeño y apoyándolos en decisiones difíciles, para asegurar consistencia de ejecución entre distintos equipos.",
        "Define prioridades técnicas junto a Producto negociando alcance y capacidad disponible, con el fin de que los compromisos hechos al negocio sean realistas y cumplibles.",
        "Asegura buenas prácticas de arquitectura y calidad de código mediante revisiones periódicas y estándares compartidos, para prevenir que decisiones técnicas de corto plazo generen problemas mayores más adelante.",
        "Gestiona riesgos técnicos y deuda técnica priorizando qué se corrige primero según su impacto en el negocio, buscando un equilibrio entre entregar rápido y mantener el sistema saludable a largo plazo.",
        "Apoya la planificación de capacidad y contratación anticipando necesidades futuras de personal, para que los equipos cuenten con el tamaño adecuado antes de que la falta de personas se convierta en un cuello de botella.",
        "Fomenta el desarrollo profesional de los líderes técnicos a su cargo mediante retroalimentación regular y oportunidades de crecimiento, con el objetivo de formar la siguiente generación de líderes de la organización."
      ] },
    en: { title: "Director of Engineering",
      purpose: "Directs several engineering teams grouped under their Engineering Managers, ensuring correct technical execution and the professional development of the leaders reporting to them. This role exists because a VP of Engineering can't directly oversee dozens of individual teams, so an intermediate leadership layer is needed that combines tactical closeness with a broader view. Its purpose is for each group of teams under their charge to meet their technical goals without losing alignment with the overall strategy.",
      responsibilities: [
        "Oversees several Engineering Managers and their teams by reviewing their performance and supporting them on difficult decisions, to ensure consistent execution across different teams.",
        "Defines technical priorities together with Product by negotiating scope and available capacity, so commitments made to the business are realistic and achievable.",
        "Ensures good architecture practices and code quality through periodic reviews and shared standards, to prevent short-term technical decisions from creating bigger problems down the road.",
        "Manages technical risk and technical debt by prioritizing what gets fixed first based on business impact, seeking a balance between shipping fast and keeping the system healthy long term.",
        "Supports capacity planning and hiring by anticipating future staffing needs, so teams have the right size before a lack of people becomes a bottleneck.",
        "Fosters the professional development of the technical leaders reporting to them through regular feedback and growth opportunities, with the goal of forming the organization's next generation of leaders."
      ] },
    skillIds: ["leadership_skill", "mentoring_skill", "technicaldebt", "agile", "roadmap", "communication_skill"] },
  { id: "engineering_manager", areaId: "leadership", specialtyId: "spec_engmgmt", level: "manager", reportsTo: "director_engineering",
    es: { title: "Engineering Manager",
      purpose: "Lidera un equipo de desarrolladores, equilibrando la gestión de personas (crecimiento, motivación, desempeño) con la entrega técnica de calidad del equipo. Lo hace porque un equipo de ingeniería necesita tanto dirección técnica como cuidado del bienestar y desarrollo de cada persona, algo que un rol puramente técnico no cubre por sí solo. Su fin es que el equipo entregue de forma consistente y, a la vez, cada persona crezca profesionalmente dentro de él.",
      responsibilities: [
        "Gestiona y desarrolla al equipo de desarrolladores mediante reuniones 1 a 1, retroalimentación continua y planes de crecimiento individuales, para que cada persona mejore sus habilidades y se mantenga motivada en su rol.",
        "Planifica y prioriza el trabajo del equipo junto a Producto, balanceando nuevas funciones con mantenimiento técnico, con el fin de que el equipo avance en lo importante sin acumular deuda técnica invisible.",
        "Elimina obstáculos que frenan al equipo, ya sean técnicos, de proceso o de comunicación con otras áreas, para que los desarrolladores puedan enfocar su tiempo en construir en vez de resolver fricciones organizacionales.",
        "Revisa decisiones técnicas importantes junto al equipo, aportando experiencia sin necesariamente tomar la decisión final por ellos, buscando desarrollar el criterio técnico del equipo a largo plazo.",
        "Da seguimiento a métricas de entrega y calidad (velocidad, errores en producción, satisfacción del equipo), para detectar a tiempo si algo no está funcionando antes de que se vuelva un problema grave.",
        "Participa en la contratación y evaluación de desempeño del equipo definiendo criterios claros y objetivos, con el objetivo de construir un equipo balanceado en habilidades y con expectativas de crecimiento claras."
      ] },
    en: { title: "Engineering Manager",
      purpose: "Leads a team of developers, balancing people management (growth, motivation, performance) with the team's quality technical delivery. This is needed because an engineering team requires both technical direction and care for each person's wellbeing and development, something a purely technical role doesn't cover on its own. Its purpose is for the team to deliver consistently while each person grows professionally within it.",
      responsibilities: [
        "Manages and develops the development team through 1:1 meetings, ongoing feedback and individual growth plans, so each person improves their skills and stays motivated in their role.",
        "Plans and prioritizes the team's work together with Product, balancing new features with technical maintenance, so the team moves forward on what matters without accumulating invisible technical debt.",
        "Removes obstacles that slow the team down, whether technical, process-related or related to communication with other areas, so developers can focus their time on building instead of resolving organizational friction.",
        "Reviews important technical decisions together with the team, contributing experience without necessarily making the final call for them, aiming to build the team's own technical judgment over time.",
        "Tracks delivery and quality metrics (velocity, production errors, team satisfaction), to catch early if something isn't working before it becomes a serious problem.",
        "Participates in hiring and performance evaluation by defining clear, objective criteria, with the goal of building a balanced team with clear growth expectations."
      ] },
    skillIds: ["leadership_skill", "mentoring_skill", "communication_skill", "agile", "scrum", "kpi", "teamwork_skill"] },

  // ---------- DEV ----------
  { id: "frontend_developer", areaId: "dev", specialtyId: "spec_frontend", level: "individual-contributor", reportsTo: "engineering_manager",
    es: { title: "Desarrollador Frontend",
      purpose: "Construye la parte visual e interactiva de aplicaciones web con la que los usuarios interactúan directamente: pantallas, botones, formularios y animaciones. Lo hace porque, sin importar qué tan buena sea la lógica interna de un sistema, si la interfaz es lenta, confusa o poco fiable, los usuarios simplemente no la usarán. Su fin es que cada interacción del usuario con la pantalla se sienta rápida, clara y libre de errores.",
      responsibilities: [
        "Traduce diseños de UI/UX en código funcional trabajando de cerca con diseñadores, para que el producto final se vea y funcione tal como fue pensado, sin perder fidelidad al pasar del diseño al código.",
        "Construye componentes de interfaz reutilizables siguiendo el sistema de diseño del producto, con el fin de que distintas pantallas se vean consistentes y no haya que reconstruir lo mismo una y otra vez.",
        "Optimiza el rendimiento y velocidad de carga de las páginas identificando cuellos de botella en el código o en los recursos cargados, buscando que los usuarios no abandonen el sitio por lentitud.",
        "Asegura que el sitio funcione bien en distintos dispositivos y navegadores probando en múltiples entornos, para que la experiencia sea consistente sin importar cómo acceda cada usuario.",
        "Conecta la interfaz con las APIs del backend manejando estados de carga, error y datos reales, con el objetivo de que la aplicación muestre información actualizada y se comporte correctamente ante fallos de red.",
        "Corrige errores visuales y de funcionamiento reportados por usuarios o el equipo de QA, priorizando los que más afectan la experiencia, para mantener la confianza de los usuarios en el producto.",
        "Colabora con diseñadores UX/UI y desarrolladores backend en reuniones técnicas y de planificación, para que las decisiones de cada área consideren las limitaciones y posibilidades de las demás."
      ] },
    en: { title: "Frontend Developer",
      purpose: "Builds the visual, interactive part of web applications that users interact with directly: screens, buttons, forms and animations. This matters because no matter how good a system's internal logic is, if the interface is slow, confusing or unreliable, users simply won't use it. Its purpose is for every interaction a user has with the screen to feel fast, clear and error-free.",
      responsibilities: [
        "Translates UI/UX designs into working code by working closely with designers, so the final product looks and works exactly as intended, without losing fidelity going from design to code.",
        "Builds reusable interface components following the product's design system, so different screens look consistent and the same thing doesn't need to be rebuilt over and over.",
        "Optimizes page performance and load speed by identifying bottlenecks in the code or loaded resources, aiming to keep users from abandoning the site due to slowness.",
        "Ensures the site works well across devices and browsers by testing in multiple environments, so the experience is consistent no matter how each user accesses it.",
        "Connects the interface to backend APIs, handling loading, error and real data states, with the goal of showing up-to-date information and behaving correctly when network failures occur.",
        "Fixes visual and functional bugs reported by users or the QA team, prioritizing those with the biggest impact on the experience, to maintain users' trust in the product.",
        "Collaborates with UX/UI designers and backend developers in technical and planning meetings, so decisions made in each area account for the constraints and possibilities of the others."
      ] },
    skillIds: ["javascript", "typescript", "react", "html5", "css3", "responsivedesign", "restapi", "axios", "lodash", "git", "problemsolving_skill", "teamwork_skill"] },
  { id: "backend_developer", areaId: "dev", specialtyId: "spec_backend", level: "individual-contributor", reportsTo: "engineering_manager",
    es: { title: "Desarrollador Backend",
      purpose: "Construye la lógica de negocio, las reglas y las conexiones a bases de datos que hacen funcionar una aplicación 'por detrás' de lo que el usuario ve. Lo hace porque toda la información que un usuario ingresa o consulta (un pago, un pedido, un mensaje) debe procesarse, validarse y guardarse de forma correcta y segura en algún lugar, y esa responsabilidad recae en el backend. Su fin es que los datos del sistema sean siempre correctos, seguros y estén disponibles cuando se necesiten.",
      responsibilities: [
        "Diseña y construye APIs para que otras aplicaciones (el frontend, apps móviles u otros sistemas) consuman datos de forma ordenada, con el fin de que distintos equipos puedan integrarse sin conocer los detalles internos del sistema.",
        "Diseña y optimiza el acceso a bases de datos estructurando tablas y consultas de forma eficiente, buscando que el sistema responda rápido incluso cuando la cantidad de datos crece con el tiempo.",
        "Implementa la lógica de negocio de la aplicación traduciendo reglas del negocio (como descuentos, permisos o validaciones) en código confiable, para que el sistema se comporte exactamente como el negocio necesita.",
        "Asegura la seguridad y el rendimiento del servidor aplicando buenas prácticas de autenticación, validación de datos y manejo de errores, con el objetivo de proteger la información y evitar caídas del sistema.",
        "Escribe pruebas automáticas para el código que construye, verificando casos normales y casos límite, para detectar errores antes de que lleguen a producción y afecten a usuarios reales.",
        "Documenta los servicios y APIs construidos explicando cómo usarlos y qué esperar de ellos, buscando que otros equipos puedan integrarse sin depender de preguntar directamente a quien los construyó.",
        "Colabora con el equipo de frontend y DevOps ajustando contratos de datos y procesos de despliegue, para que los distintos componentes del sistema trabajen juntos sin fricciones."
      ] },
    en: { title: "Backend Developer",
      purpose: "Builds the business logic, rules and database connections that make an application work 'behind the scenes' of what the user sees. This matters because all the information a user enters or looks up (a payment, an order, a message) must be processed, validated and stored correctly and securely somewhere, and that responsibility falls on the backend. Its purpose is for the system's data to always be correct, secure and available when needed.",
      responsibilities: [
        "Designs and builds APIs for other applications (the frontend, mobile apps or other systems) to consume data in an organized way, so different teams can integrate without knowing the system's internal details.",
        "Designs and optimizes database access by structuring tables and queries efficiently, aiming for the system to respond quickly even as the amount of data grows over time.",
        "Implements the application's business logic by translating business rules (like discounts, permissions or validations) into reliable code, so the system behaves exactly as the business needs it to.",
        "Ensures server security and performance by applying good authentication, data validation and error-handling practices, with the goal of protecting information and preventing system outages.",
        "Writes automated tests for the code it builds, covering normal cases and edge cases, to catch errors before they reach production and affect real users.",
        "Documents the services and APIs built, explaining how to use them and what to expect from them, aiming for other teams to integrate without depending on asking whoever built them directly.",
        "Collaborates with the frontend and DevOps teams by adjusting data contracts and deployment processes, so the system's different components work together without friction."
      ] },
    skillIds: ["python", "java", "nodejs", "sql", "restapi", "microservices", "postgresql", "hibernate", "requests", "maven_gradle", "unittesting", "problemsolving_skill", "criticalthinking_skill"] },
  { id: "fullstack_developer", areaId: "dev", specialtyId: "spec_fullstack", level: "individual-contributor", reportsTo: "engineering_manager",
    es: { title: "Desarrollador Full Stack",
      purpose: "Construye tanto la parte visible (frontend) como la parte interna (backend) de una aplicación, siendo capaz de moverse entre ambos mundos según lo que el proyecto necesite en cada momento. Lo hace porque en equipos pequeños o proyectos que necesitan avanzar rápido, no siempre es posible tener especialistas separados para cada capa del sistema. Su fin es entregar funcionalidades completas de principio a fin sin depender de coordinar constantemente con otra persona para cada pieza.",
      responsibilities: [
        "Desarrolla funcionalidades completas de principio a fin, desde la base de datos hasta la pantalla final, para reducir el tiempo de coordinación entre distintas personas y acelerar la entrega de una función.",
        "Diseña interfaces de usuario y también la lógica del servidor según lo que cada tarea requiera, buscando entender el impacto de una decisión técnica en todo el sistema, no solo en una capa.",
        "Trabaja con bases de datos y APIs tanto para consumir información como para exponerla a otros sistemas, con el fin de que los datos fluyan correctamente entre todas las partes de la aplicación.",
        "Participa en decisiones de arquitectura general aportando una visión de extremo a extremo del sistema, para evitar decisiones que optimicen una capa a costa de otra.",
        "Realiza pruebas y corrige errores en toda la aplicación, sin limitarse a una sola capa, buscando que el producto funcione de forma coherente de principio a fin.",
        "Colabora estrechamente con diseño y producto ajustando alcance y prioridades según la capacidad real de desarrollo, para que los compromisos hechos al negocio sean realistas."
      ] },
    en: { title: "Full Stack Developer",
      purpose: "Builds both the visible part (frontend) and the internal part (backend) of an application, able to move between both worlds depending on what the project needs at each moment. This matters because in small teams or projects that need to move fast, it's not always possible to have separate specialists for each layer of the system. Its purpose is to deliver complete features end to end without constantly depending on coordinating with someone else for every piece.",
      responsibilities: [
        "Develops complete features end to end, from the database to the final screen, to reduce coordination time between different people and speed up the delivery of a feature.",
        "Designs user interfaces as well as server logic depending on what each task requires, seeking to understand the impact of a technical decision on the whole system, not just one layer.",
        "Works with databases and APIs both to consume information and to expose it to other systems, so data flows correctly across all parts of the application.",
        "Participates in overall architecture decisions by bringing an end-to-end view of the system, to avoid decisions that optimize one layer at the expense of another.",
        "Tests and fixes bugs across the whole application, not limited to a single layer, aiming for the product to behave coherently from start to finish.",
        "Collaborates closely with design and product by adjusting scope and priorities based on real development capacity, so commitments made to the business are realistic."
      ] },
    skillIds: ["javascript", "typescript", "react", "nodejs", "sql", "restapi", "websocket", "git", "adaptability_skill", "problemsolving_skill"] },
  { id: "mobile_developer", areaId: "dev", specialtyId: "spec_mobile", level: "individual-contributor", reportsTo: "engineering_manager",
    es: { title: "Desarrollador Móvil (iOS/Android)",
      purpose: "Diseña y construye aplicaciones que funcionan en celulares y tablets, ya sea de forma nativa para una sola plataforma o multiplataforma para varias a la vez. Lo hace porque el celular es, para la mayoría de usuarios en el mundo, la forma principal de acceder a internet y a los productos digitales, así que una mala experiencia móvil afecta directamente al negocio. Su fin es que la app funcione de forma fluida, confiable y con buen uso de batería en la mayor cantidad posible de dispositivos.",
      responsibilities: [
        "Desarrolla funcionalidades para apps iOS y/o Android siguiendo las guías de diseño de cada plataforma, para que la app se sienta natural y familiar dentro de cada sistema operativo.",
        "Optimiza el rendimiento y consumo de batería de la app identificando procesos costosos, buscando que los usuarios no desinstalen la app por lentitud o por agotar la batería del dispositivo.",
        "Integra la app con servicios y APIs externas (pagos, notificaciones, mapas) siguiendo buenas prácticas de manejo de red y errores, con el fin de que esas integraciones funcionen incluso con conexión inestable.",
        "Publica y mantiene la app en App Store y/o Google Play, gestionando versiones y cumpliendo las políticas de cada tienda, para evitar rechazos o suspensiones que afecten la disponibilidad del producto.",
        "Corrige errores reportados por usuarios priorizando los que afectan a más personas o a funciones críticas, buscando mantener una buena calificación y reputación de la app en las tiendas.",
        "Asegura que la app funcione en distintos modelos y tamaños de dispositivo mediante pruebas en equipos variados, para que la experiencia sea consistente sin importar el celular que use cada usuario."
      ] },
    en: { title: "Mobile Developer (iOS/Android)",
      purpose: "Designs and builds applications that run on phones and tablets, either natively for a single platform or cross-platform for several at once. This matters because for most users in the world, the phone is the main way of accessing the internet and digital products, so a poor mobile experience directly affects the business. Its purpose is for the app to run smoothly, reliably and with good battery usage on as many devices as possible.",
      responsibilities: [
        "Develops features for iOS and/or Android apps following each platform's design guidelines, so the app feels natural and familiar within each operating system.",
        "Optimizes the app's performance and battery usage by identifying costly processes, aiming to keep users from uninstalling the app due to slowness or draining the device's battery.",
        "Integrates the app with external services and APIs (payments, notifications, maps) following good networking and error-handling practices, so those integrations work even with an unstable connection.",
        "Publishes and maintains the app on the App Store and/or Google Play, managing versions and complying with each store's policies, to avoid rejections or suspensions that affect the product's availability.",
        "Fixes bugs reported by users, prioritizing those affecting the most people or critical features, aiming to maintain a good rating and reputation for the app in the stores.",
        "Ensures the app works across different device models and sizes through testing on varied hardware, so the experience is consistent no matter which phone each user has."
      ] },
    skillIds: ["swift", "kotlin", "reactnative", "flutter", "restapi", "retrofit_alamofire", "git", "problemsolving_skill", "adaptability_skill"] },
  { id: "embedded_engineer", areaId: "dev", specialtyId: "spec_embedded", level: "individual-contributor", reportsTo: "engineering_manager",
    es: { title: "Ingeniero de Sistemas Embebidos / Firmware",
      purpose: "Programa el software que controla directamente dispositivos físicos y hardware, como sensores, electrodomésticos o equipos industriales. Lo hace porque ese software (firmware) debe funcionar con recursos de memoria y energía muy limitados, y errores en él pueden afectar directamente el funcionamiento físico del dispositivo, no solo una pantalla. Su fin es que el hardware se comporte de forma confiable y eficiente durante toda su vida útil, muchas veces sin posibilidad de actualizarse fácilmente después.",
      responsibilities: [
        "Escribe código que interactúa directamente con componentes de hardware (sensores, motores, pantallas) siguiendo las especificaciones técnicas del fabricante, para que el dispositivo se comporte exactamente como fue diseñado.",
        "Optimiza el uso de memoria y energía en dispositivos con recursos limitados, ya que a diferencia del software convencional, en firmware cada byte y cada milisegundo de batería cuentan.",
        "Prueba el software junto con el hardware físico en laboratorio, verificando que ambos trabajen bien juntos, porque un error que en software se corrige con una actualización, en hardware puede requerir rediseñar una pieza física.",
        "Depura problemas que combinan software y electrónica usando herramientas especializadas de diagnóstico, buscando identificar si una falla viene del código, del componente físico o de la interacción entre ambos.",
        "Documenta el comportamiento del sistema embebido y sus limitaciones técnicas, para que otros equipos (hardware, calidad, producto) entiendan qué es posible y qué no dentro de las restricciones físicas del dispositivo.",
        "Colabora con ingenieros de hardware desde las etapas tempranas de diseño, con el fin de que las decisiones de hardware consideren las necesidades del software desde el principio y no como un ajuste posterior."
      ] },
    en: { title: "Embedded Software / Firmware Engineer",
      purpose: "Programs the software that directly controls physical devices and hardware, such as sensors, appliances or industrial equipment. This matters because that software (firmware) must run with very limited memory and power resources, and bugs in it can directly affect the device's physical behavior, not just a screen. Its purpose is for the hardware to behave reliably and efficiently throughout its entire useful life, often without the possibility of an easy update afterward.",
      responsibilities: [
        "Writes code that interacts directly with hardware components (sensors, motors, displays) following the manufacturer's technical specifications, so the device behaves exactly as designed.",
        "Optimizes memory and power usage on resource-constrained devices, since unlike conventional software, in firmware every byte and every millisecond of battery life counts.",
        "Tests software together with the physical hardware in a lab setting, verifying both work well together, because an error that in software is fixed with an update might, in hardware, require redesigning a physical part.",
        "Debugs issues combining software and electronics using specialized diagnostic tools, seeking to identify whether a failure comes from the code, the physical component, or the interaction between both.",
        "Documents the embedded system's behavior and its technical limitations, so other teams (hardware, quality, product) understand what's possible and what isn't within the device's physical constraints.",
        "Collaborates with hardware engineers from early design stages, so hardware decisions consider software needs from the start rather than as a later adjustment."
      ] },
    skillIds: ["c", "cpp", "problemsolving_skill", "criticalthinking_skill", "unittesting"] },
  { id: "game_developer", areaId: "dev", specialtyId: "spec_game", level: "individual-contributor", reportsTo: "engineering_manager",
    es: { title: "Desarrollador de Videojuegos",
      purpose: "Programa la mecánica, gráficos e interactividad de videojuegos, transformando el diseño creativo del juego en una experiencia jugable y divertida. Lo hace porque el diseño de un juego en papel (reglas, niveles, personajes) necesita convertirse en código que realmente se ejecute, responda a la entrada del jugador en tiempo real y se sienta bien al jugarlo. Su fin es que la visión creativa del juego se traduzca en una experiencia técnica fluida, sin errores que rompan la inmersión del jugador.",
      responsibilities: [
        "Programa la mecánica y reglas del juego (movimiento, combate, progresión) traduciendo el diseño del juego en sistemas que funcionan en tiempo real, para que las reglas pensadas por diseño se sientan bien al jugarlas.",
        "Implementa gráficos, animaciones y efectos visuales optimizando su rendimiento, buscando que el juego se vea atractivo sin sacrificar la fluidez de los cuadros por segundo.",
        "Optimiza el rendimiento del juego en distintos dispositivos ajustando la complejidad gráfica y de cómputo según el hardware disponible, con el fin de que el juego sea jugable tanto en equipos potentes como más modestos.",
        "Corrige errores y ajusta la jugabilidad (balance) analizando cómo juegan realmente los usuarios, para que el juego sea justo, desafiante y divertido en la práctica, no solo en la teoría de diseño.",
        "Integra sistemas como física, sonido e inteligencia artificial de enemigos combinando distintas piezas técnicas en una experiencia coherente, buscando que todos los sistemas trabajen juntos sin conflictos ni errores visibles.",
        "Colabora con diseñadores de juego y artistas iterando rápidamente sobre prototipos jugables, para validar si una idea de diseño realmente funciona antes de invertir tiempo en pulirla por completo."
      ] },
    en: { title: "Game Developer",
      purpose: "Programs the mechanics, graphics and interactivity of video games, turning the game's creative design into a playable, fun experience. This matters because a game's design on paper (rules, levels, characters) needs to become code that actually runs, responds to player input in real time, and feels good to play. Its purpose is for the game's creative vision to translate into a smooth technical experience, free of bugs that break the player's immersion.",
      responsibilities: [
        "Programs the game's mechanics and rules (movement, combat, progression) by translating the game design into systems that run in real time, so the rules designers came up with feel good to play.",
        "Implements graphics, animations and visual effects while optimizing their performance, aiming for the game to look appealing without sacrificing smooth frame rates.",
        "Optimizes game performance across devices by adjusting graphical and computational complexity based on available hardware, so the game is playable on both powerful and modest machines.",
        "Fixes bugs and tunes gameplay balance by analyzing how users actually play, so the game is fair, challenging and fun in practice, not just in the design theory.",
        "Integrates systems like physics, sound and enemy AI, combining different technical pieces into a coherent experience, aiming for all systems to work together without conflicts or visible glitches.",
        "Collaborates with game designers and artists by quickly iterating on playable prototypes, to validate whether a design idea actually works before investing time in fully polishing it."
      ] },
    skillIds: ["csharp", "cpp", "problemsolving_skill", "teamwork_skill", "adaptability_skill"] },

  // ---------- ARCHITECTURE ----------
  { id: "technical_lead", areaId: "architecture", specialtyId: "spec_techlead", level: "individual-contributor", reportsTo: "director_engineering",
    es: { title: "Technical Lead / Staff Engineer",
      purpose: "Guía técnicamente a uno o varios equipos, tomando decisiones de diseño complejas y asegurando la calidad técnica del código sin dejar de programar activamente. Lo hace porque, más allá de un cierto nivel de complejidad, un equipo necesita a alguien que vea el panorama técnico completo y ayude a tomar decisiones que un desarrollador individual, enfocado en su propia tarea, no siempre puede ver. Su fin es que las decisiones técnicas del equipo sean coherentes entre sí y sostenibles en el tiempo.",
      responsibilities: [
        "Define el enfoque técnico de proyectos complejos evaluando distintas alternativas de diseño antes de empezar a construir, para reducir el riesgo de tener que rehacer trabajo importante a mitad de camino.",
        "Revisa código y guía buenas prácticas de ingeniería dando retroalimentación constructiva y específica, buscando elevar el nivel técnico general del equipo, no solo corregir errores puntuales.",
        "Mentoriza a desarrolladores menos experimentados compartiendo su experiencia técnica de forma cercana y continua, con el fin de acelerar su crecimiento y reducir su dependencia de supervisión constante.",
        "Identifica y reduce riesgos técnicos y deuda técnica priorizando qué resolver primero según su impacto real, para evitar que problemas técnicos acumulados frenen al equipo más adelante.",
        "Colabora con arquitectos y el Engineering Manager en decisiones clave aportando el detalle técnico que la gestión por sí sola no siempre tiene, buscando decisiones bien informadas tanto técnica como organizacionalmente.",
        "Investiga y propone nuevas tecnologías o herramientas evaluando su madurez y encaje real con las necesidades del equipo, con el objetivo de mejorar la productividad sin introducir riesgo innecesario."
      ] },
    en: { title: "Technical Lead / Staff Engineer",
      purpose: "Technically guides one or more teams, making complex design decisions and ensuring code quality while still actively coding. This matters because beyond a certain level of complexity, a team needs someone who sees the full technical picture and helps make decisions an individual developer, focused on their own task, doesn't always see. Its purpose is for the team's technical decisions to be coherent with each other and sustainable over time.",
      responsibilities: [
        "Defines the technical approach for complex projects by evaluating different design alternatives before starting to build, to reduce the risk of having to redo significant work midway through.",
        "Reviews code and guides good engineering practices by giving constructive, specific feedback, aiming to raise the team's overall technical level, not just fix individual errors.",
        "Mentors less experienced developers by sharing their technical experience closely and continuously, in order to accelerate their growth and reduce their dependence on constant supervision.",
        "Identifies and reduces technical risk and technical debt by prioritizing what to solve first based on real impact, to prevent accumulated technical problems from slowing the team down later.",
        "Collaborates with architects and the Engineering Manager on key decisions, contributing technical detail that management alone doesn't always have, aiming for decisions that are well informed both technically and organizationally.",
        "Researches and proposes new technologies or tools by evaluating their maturity and real fit with the team's needs, with the goal of improving productivity without introducing unnecessary risk."
      ] },
    skillIds: ["designpattern", "cleancode", "refactoring", "mentoring_skill", "criticalthinking_skill", "microservices", "git"] },
  { id: "solutions_architect", areaId: "architecture", specialtyId: "spec_solution", level: "individual-contributor", reportsTo: "director_engineering",
    es: { title: "Arquitecto de Soluciones",
      purpose: "Diseña la estructura técnica de soluciones específicas para resolver problemas de negocio, asegurando que las distintas piezas tecnológicas encajen bien entre sí. Lo hace porque, ante un problema de negocio complejo, elegir mal la arquitectura desde el inicio puede generar años de dificultades técnicas y costos innecesarios más adelante. Su fin es que la solución técnica elegida resuelva el problema de negocio de forma eficiente, escalable y mantenible.",
      responsibilities: [
        "Diseña la arquitectura técnica de proyectos o productos específicos analizando requerimientos de negocio y restricciones técnicas, para que la solución elegida realmente resuelva el problema planteado.",
        "Elige tecnologías y patrones de integración adecuados evaluando madurez, costo y capacidad del equipo, buscando decisiones que el equipo pueda sostener a largo plazo, no solo implementar una vez.",
        "Evalúa el impacto técnico de nuevos requerimientos antes de que se comprometan con el negocio, con el fin de detectar a tiempo si algo pedido es técnicamente inviable o muy costoso de construir.",
        "Documenta decisiones de arquitectura explicando el porqué de cada elección, no solo el qué, para que futuros equipos entiendan el contexto detrás de una decisión y no la reviertan sin entender sus razones.",
        "Asesora a los equipos de desarrollo durante la implementación resolviendo dudas técnicas que surgen al construir la solución, buscando que la arquitectura diseñada se implemente correctamente en la práctica.",
        "Asegura que la solución cumpla con requisitos de escalabilidad y seguridad desde el diseño, para evitar que esos aspectos se traten como un problema a resolver después de que el sistema ya esté construido."
      ] },
    en: { title: "Solutions Architect",
      purpose: "Designs the technical architecture of specific solutions to solve business problems, ensuring the different technology pieces fit well together. This matters because, faced with a complex business problem, choosing the wrong architecture from the start can create years of technical difficulty and unnecessary cost down the road. Its purpose is for the chosen technical solution to solve the business problem efficiently, scalably and maintainably.",
      responsibilities: [
        "Designs the technical architecture of specific projects or products by analyzing business requirements and technical constraints, so the chosen solution truly solves the problem at hand.",
        "Chooses appropriate technologies and integration patterns by evaluating maturity, cost and team capability, aiming for decisions the team can sustain long term, not just implement once.",
        "Assesses the technical impact of new requirements before they're committed to the business, in order to catch early whether something requested is technically unfeasible or very costly to build.",
        "Documents architecture decisions explaining the why behind each choice, not just the what, so future teams understand the context behind a decision and don't reverse it without understanding its reasons.",
        "Advises development teams during implementation, resolving technical questions that come up while building the solution, so the designed architecture is correctly implemented in practice.",
        "Ensures the solution meets scalability and security requirements from the design stage, to avoid treating those aspects as a problem to solve after the system is already built."
      ] },
    skillIds: ["microservices", "restapi", "scalability", "cloud", "designpattern", "swagger", "stakeholder", "communication_skill"] },
  { id: "enterprise_architect", areaId: "architecture", specialtyId: "spec_enterprise", level: "manager", reportsTo: "cto",
    es: { title: "Arquitecto Empresarial (Enterprise Architect)",
      purpose: "Diseña la estructura tecnológica general de toda la organización, alineando sistemas, procesos y estrategia de negocio a largo plazo, no solo un proyecto individual. Lo hace porque decisiones técnicas tomadas de forma aislada por distintos equipos, sin una visión conjunta, tienden a generar duplicidad de sistemas y dificultad para conectarlos entre sí. Su fin es que toda la tecnología de la empresa funcione como un sistema coherente, no como un conjunto de islas desconectadas.",
      responsibilities: [
        "Define estándares y principios de arquitectura para toda la empresa documentándolos de forma accesible, para que cualquier equipo tenga una guía clara al tomar decisiones técnicas nuevas.",
        "Evalúa cómo los nuevos proyectos encajan en el panorama tecnológico general antes de que empiecen, buscando detectar duplicidades o conflictos con sistemas existentes desde el inicio.",
        "Gestiona la relación entre sistemas nuevos y sistemas legados definiendo estrategias de convivencia o migración, con el fin de modernizar la tecnología de la empresa sin detener las operaciones actuales.",
        "Asesora a la alta dirección en decisiones tecnológicas estratégicas traduciendo implicaciones técnicas en términos de negocio, para que esas decisiones se tomen con información técnica real.",
        "Reduce la duplicidad de sistemas y tecnologías dentro de la empresa identificando dónde distintos equipos resuelven el mismo problema de formas distintas, buscando ahorrar costos y simplificar el mantenimiento general.",
        "Coordina con arquitectos de soluciones, datos y nube alineando sus decisiones particulares con los principios generales de arquitectura, para mantener coherencia entre las distintas iniciativas tecnológicas de la empresa."
      ] },
    en: { title: "Enterprise Architect",
      purpose: "Designs the overall technology structure of the entire organization, aligning systems, processes and long-term business strategy, not just a single project. This matters because technical decisions made in isolation by different teams, without a shared view, tend to create duplicate systems and difficulty connecting them to each other. Its purpose is for all of the company's technology to work as a coherent system, not as a set of disconnected islands.",
      responsibilities: [
        "Defines architecture standards and principles for the whole company, documenting them accessibly, so any team has a clear guide when making new technical decisions.",
        "Assesses how new projects fit into the overall technology landscape before they start, seeking to catch duplication or conflicts with existing systems from the outset.",
        "Manages the relationship between new systems and legacy systems by defining coexistence or migration strategies, so the company's technology can be modernized without stopping current operations.",
        "Advises senior leadership on strategic technology decisions by translating technical implications into business terms, so those decisions are made with real technical information.",
        "Reduces duplication of systems and technologies across the company by identifying where different teams solve the same problem in different ways, aiming to save costs and simplify overall maintenance.",
        "Coordinates with solution, data and cloud architects, aligning their individual decisions with overall architecture principles, to maintain coherence across the company's different technology initiatives."
      ] },
    skillIds: ["legacysystem", "roadmap", "stakeholder", "scalability", "leadership_skill", "communication_skill"] },
  { id: "cloud_architect", areaId: "architecture", specialtyId: "spec_cloudarch", level: "individual-contributor", reportsTo: "enterprise_architect",
    es: { title: "Arquitecto Cloud",
      purpose: "Diseña cómo se estructura la infraestructura de una empresa en la nube, buscando el balance óptimo entre costo, seguridad y rendimiento. Lo hace porque los proveedores de nube ofrecen cientos de servicios distintos, y elegir mal cómo combinarlos puede generar costos innecesarios, riesgos de seguridad o problemas de rendimiento difíciles de corregir después. Su fin es que la infraestructura en la nube soporte el crecimiento del negocio de forma segura y con un costo controlado.",
      responsibilities: [
        "Diseña arquitecturas de infraestructura en la nube (AWS, Azure, GCP) considerando redundancia y recuperación ante fallos, para que los sistemas sigan funcionando incluso si una parte de la infraestructura falla.",
        "Define estrategias de migración de sistemas hacia la nube priorizando qué mover primero según riesgo y beneficio esperado, buscando una transición ordenada en vez de una migración caótica y riesgosa.",
        "Optimiza costos de los servicios en la nube identificando recursos subutilizados o mal dimensionados, con el fin de que la empresa pague solo por la capacidad que realmente necesita.",
        "Establece estándares de seguridad para la infraestructura cloud definiendo cómo se gestionan accesos, redes y datos sensibles, para reducir el riesgo de exposición o filtración de información.",
        "Evalúa el uso de contenedores y arquitecturas serverless según el caso de uso específico, buscando elegir el enfoque que dé el mejor balance de costo, velocidad de desarrollo y facilidad de mantenimiento.",
        "Asesora a equipos de DevOps e infraestructura durante la implementación, resolviendo dudas técnicas sobre cómo aplicar correctamente la arquitectura diseñada en la práctica diaria."
      ] },
    en: { title: "Cloud Architect",
      purpose: "Designs how a company's infrastructure is structured in the cloud, seeking the optimal balance between cost, security and performance. This matters because cloud providers offer hundreds of different services, and choosing poorly how to combine them can create unnecessary costs, security risks or performance problems that are hard to fix later. Its purpose is for the cloud infrastructure to support the business's growth securely and with controlled cost.",
      responsibilities: [
        "Designs cloud infrastructure architectures (AWS, Azure, GCP) considering redundancy and failure recovery, so systems keep running even if part of the infrastructure fails.",
        "Defines strategies for migrating systems to the cloud by prioritizing what to move first based on risk and expected benefit, aiming for an orderly transition instead of a chaotic, risky migration.",
        "Optimizes cloud service costs by identifying underused or oversized resources, so the company pays only for the capacity it actually needs.",
        "Establishes security standards for cloud infrastructure by defining how access, networks and sensitive data are managed, to reduce the risk of exposure or data leaks.",
        "Evaluates the use of containers and serverless architectures based on the specific use case, aiming to choose the approach with the best balance of cost, development speed and ease of maintenance.",
        "Advises DevOps and infrastructure teams during implementation, resolving technical questions about how to correctly apply the designed architecture in daily practice."
      ] },
    skillIds: ["aws", "azure", "gcp", "docker", "kubernetes", "iac", "scalability", "terraform", "helm"] },
  { id: "data_architect", areaId: "architecture", specialtyId: "spec_dataarch", level: "individual-contributor", reportsTo: "enterprise_architect",
    es: { title: "Arquitecto de Datos",
      purpose: "Diseña la estructura general de cómo se almacenan, organizan y fluyen los datos dentro de una organización. Lo hace porque, sin un diseño consciente, cada sistema termina guardando y nombrando los datos de forma distinta, haciendo casi imposible combinarlos o confiar en ellos para decisiones importantes. Su fin es que los datos de la empresa sean consistentes, confiables y fáciles de combinar entre distintos sistemas y equipos.",
      responsibilities: [
        "Diseña la arquitectura de bases de datos, data warehouses y data lakes considerando el volumen y tipo de datos esperado, para que la infraestructura de datos soporte el crecimiento futuro de la empresa sin rediseños costosos.",
        "Define estándares de calidad y organización de los datos (nombres, formatos, definiciones comunes), con el fin de que distintos equipos hablen 'el mismo idioma' al referirse a los mismos datos.",
        "Asegura que los distintos sistemas puedan compartir datos de forma consistente diseñando las conexiones e integraciones necesarias, buscando evitar información contradictoria entre sistemas distintos.",
        "Evalúa tecnologías de almacenamiento y procesamiento de datos según el caso de uso (analítica, tiempo real, machine learning), para elegir la herramienta correcta en vez de una solución única para todo.",
        "Colabora con ingenieros y científicos de datos entendiendo sus necesidades reales de acceso y procesamiento, con el objetivo de que la arquitectura diseñada facilite su trabajo diario en vez de complicarlo.",
        "Apoya el cumplimiento de normas de privacidad y gobierno de datos incorporando esas exigencias desde el diseño de la arquitectura, para evitar rediseños costosos por incumplimientos detectados tarde."
      ] },
    en: { title: "Data Architect",
      purpose: "Designs the overall structure of how data is stored, organized and flows within an organization. This matters because without deliberate design, each system ends up storing and naming data differently, making it almost impossible to combine or trust it for important decisions. Its purpose is for the company's data to be consistent, reliable and easy to combine across different systems and teams.",
      responsibilities: [
        "Designs the architecture of databases, data warehouses and data lakes considering expected data volume and type, so the data infrastructure supports the company's future growth without costly redesigns.",
        "Defines data quality and organization standards (names, formats, common definitions), so different teams speak 'the same language' when referring to the same data.",
        "Ensures different systems can share data consistently by designing the necessary connections and integrations, aiming to avoid contradictory information between different systems.",
        "Evaluates data storage and processing technologies based on the use case (analytics, real time, machine learning), choosing the right tool instead of a single solution for everything.",
        "Collaborates with data engineers and data scientists by understanding their real access and processing needs, with the goal of the designed architecture making their daily work easier, not harder.",
        "Supports compliance with privacy and data governance rules by incorporating those requirements from the architecture design stage, to avoid costly redesigns from compliance issues caught too late."
      ] },
    skillIds: ["datawarehouse", "datalake", "sql", "nosql", "etl", "bigquery", "scalability"] }
]);
window.ROLES = ROLES;
