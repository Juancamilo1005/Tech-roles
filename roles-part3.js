// Cargos - Parte 3: Ciberseguridad, Inteligencia Artificial & Machine Learning
ROLES = ROLES.concat([
  // ---------- SECURITY ----------
  { id: "ciso", areaId: "security", specialtyId: "spec_secleadership", level: "executive", reportsTo: "cto",
    es: { title: "Chief Information Security Officer (CISO)",
      purpose: "Lidera la estrategia de ciberseguridad de la organización, protegiendo la información y los sistemas frente a amenazas mientras se habilita el crecimiento del negocio. Lo hace porque los ataques cibernéticos son hoy uno de los riesgos más costosos y frecuentes para cualquier empresa, y sin liderazgo dedicado, la seguridad termina siendo responsabilidad de nadie en particular. Su fin es que el negocio pueda innovar y crecer con un nivel de riesgo de seguridad conocido y aceptado, no ignorado.",
      responsibilities: [
        "Define la estrategia y políticas de seguridad de la organización priorizando los riesgos más críticos para el negocio, para enfocar recursos limitados donde el impacto potencial es mayor.",
        "Gestiona el presupuesto y equipo de ciberseguridad balanceando inversión en prevención, detección y respuesta, con el fin de construir una defensa completa y no solo reactiva.",
        "Reporta riesgos de seguridad a la alta dirección y la junta en lenguaje de negocio, buscando que las decisiones sobre inversión en seguridad se tomen con información real, no solo con miedo o intuición.",
        "Asegura el cumplimiento de normativas y estándares de seguridad (ISO 27001, GDPR, etc.) coordinando auditorías y controles, para evitar sanciones legales y pérdida de confianza de clientes.",
        "Lidera la respuesta ante incidentes de seguridad graves coordinando a distintos equipos bajo presión, con el objetivo de contener el daño y restaurar la normalidad lo más rápido posible.",
        "Promueve la cultura de seguridad en toda la empresa mediante capacitación y comunicación constante, buscando que la seguridad sea responsabilidad de todos, no solo del equipo técnico de seguridad."
      ] },
    en: { title: "Chief Information Security Officer (CISO)",
      purpose: "Leads the organization's cybersecurity strategy, protecting information and systems from threats while enabling business growth. This matters because cyberattacks are today one of the costliest, most frequent risks for any company, and without dedicated leadership, security ends up being no one's specific responsibility. Its purpose is for the business to innovate and grow with a known, accepted level of security risk, not an ignored one.",
      responsibilities: [
        "Defines the organization's security strategy and policies by prioritizing the most critical risks to the business, to focus limited resources where potential impact is greatest.",
        "Manages the cybersecurity budget and team by balancing investment in prevention, detection and response, in order to build a complete defense, not just a reactive one.",
        "Reports security risks to senior leadership and the board in business language, aiming for security investment decisions to be made with real information, not just fear or intuition.",
        "Ensures compliance with security regulations and standards (ISO 27001, GDPR, etc.) by coordinating audits and controls, to avoid legal penalties and loss of customer trust.",
        "Leads the response to major security incidents by coordinating different teams under pressure, with the goal of containing damage and restoring normalcy as fast as possible.",
        "Promotes a security-first culture across the company through ongoing training and communication, aiming for security to be everyone's responsibility, not just the technical security team's."
      ] },
    skillIds: ["leadership_skill", "grc", "iso27001", "incidentmgmt", "stakeholder", "communication_skill"] },
  { id: "security_manager", areaId: "security", specialtyId: "spec_secleadership", level: "manager", reportsTo: "ciso",
    es: { title: "Gerente de Seguridad de la Información",
      purpose: "Lidera los equipos operativos de seguridad, asegurando que las políticas definidas por el CISO se implementen correctamente en el día a día. Lo hace porque una buena estrategia de seguridad en papel no protege nada si no se traduce en controles técnicos reales funcionando todos los días. Su fin es cerrar la distancia entre la estrategia de seguridad definida y la protección real que existe en los sistemas.",
      responsibilities: [
        "Lidera a los equipos de SOC, ingeniería de seguridad e IAM coordinando sus prioridades diarias, para que trabajen de forma integrada en vez de resolver problemas de seguridad de forma aislada.",
        "Coordina la implementación de controles de seguridad verificando que efectivamente se apliquen en los sistemas, con el fin de que las políticas de seguridad no se queden solo en el papel.",
        "Supervisa la respuesta y gestión de incidentes asegurando que el equipo siga el proceso definido bajo presión, buscando minimizar el impacto de cada incidente detectado.",
        "Da seguimiento a auditorías y evaluaciones de vulnerabilidades priorizando qué corregir primero, con el objetivo de reducir el riesgo real de la organización de forma constante.",
        "Reporta el estado de la seguridad al CISO con métricas concretas y accionables, para que la organización tenga visibilidad real de su nivel de exposición a riesgos.",
        "Capacita a otros equipos en buenas prácticas de seguridad adaptando el mensaje a audiencias no técnicas, buscando reducir el error humano, una de las causas más comunes de incidentes de seguridad."
      ] },
    en: { title: "Information Security Manager",
      purpose: "Leads operational security teams, ensuring policies defined by the CISO are correctly implemented day to day. This matters because a good security strategy on paper protects nothing if it's not translated into real technical controls working every day. Its purpose is to close the gap between the defined security strategy and the real protection that exists in the systems.",
      responsibilities: [
        "Leads the SOC, security engineering and IAM teams by coordinating their daily priorities, so they work in an integrated way instead of solving security problems in isolation.",
        "Coordinates the implementation of security controls by verifying they're actually applied to systems, so security policies don't stay only on paper.",
        "Oversees incident response and management by ensuring the team follows the defined process under pressure, aiming to minimize the impact of every detected incident.",
        "Tracks audits and vulnerability assessments by prioritizing what gets fixed first, with the goal of steadily reducing the organization's real risk.",
        "Reports security status to the CISO with concrete, actionable metrics, so the organization has real visibility into its level of risk exposure.",
        "Trains other teams on good security practices by adapting the message to non-technical audiences, aiming to reduce human error, one of the most common causes of security incidents."
      ] },
    skillIds: ["leadership_skill", "vulnassessment", "incidentmgmt", "communication_skill", "kpi"] },
  { id: "security_engineer", areaId: "security", specialtyId: "spec_secops", level: "individual-contributor", reportsTo: "security_manager",
    es: { title: "Ingeniero de Seguridad",
      purpose: "Diseña e implementa las soluciones técnicas que protegen los sistemas y aplicaciones de una empresa frente a ataques. Lo hace porque cada sistema nuevo y cada línea de código son una posible puerta de entrada para un atacante, y esa protección debe construirse de forma deliberada, no dejarla al azar. Su fin es que la seguridad esté incorporada en el diseño de los sistemas desde el inicio, no agregada como un parche al final.",
      responsibilities: [
        "Implementa controles de seguridad en sistemas y aplicaciones (cifrado, autenticación, validación) siguiendo estándares reconocidos, para reducir las formas en que un atacante podría comprometer el sistema.",
        "Configura herramientas de detección y prevención de amenazas ajustándolas al contexto específico de la empresa, con el fin de detectar actividad maliciosa antes de que cause daño real.",
        "Revisa el código y la arquitectura en busca de fallas de seguridad antes de que lleguen a producción, buscando corregir vulnerabilidades cuando aún son baratas y rápidas de arreglar.",
        "Responde a alertas de seguridad investigando su origen y gravedad real, con el objetivo de distinguir amenazas reales de falsas alarmas y actuar con la urgencia correcta en cada caso.",
        "Automatiza procesos de seguridad (escaneo de vulnerabilidades, gestión de secretos) para que la protección funcione de forma constante sin depender de que alguien la ejecute manualmente cada vez.",
        "Asesora a equipos de desarrollo en seguridad desde el diseño, explicando riesgos de forma comprensible, buscando prevenir vulnerabilidades antes de que se conviertan en código escrito."
      ] },
    en: { title: "Security Engineer",
      purpose: "Designs and implements the technical solutions that protect a company's systems and applications from attacks. This matters because every new system and every line of code is a potential entry point for an attacker, and that protection must be deliberately built, not left to chance. Its purpose is for security to be built into systems' design from the start, not added as a patch at the end.",
      responsibilities: [
        "Implements security controls on systems and applications (encryption, authentication, validation) following recognized standards, to reduce the ways an attacker could compromise the system.",
        "Configures threat detection and prevention tools by tuning them to the company's specific context, in order to detect malicious activity before it causes real damage.",
        "Reviews code and architecture for security flaws before they reach production, aiming to fix vulnerabilities while they're still cheap and quick to address.",
        "Responds to security alerts by investigating their origin and real severity, with the goal of telling real threats apart from false alarms and acting with the right urgency in each case.",
        "Automates security processes (vulnerability scanning, secrets management) so protection works constantly without depending on someone running it manually every time.",
        "Advises development teams on security by design, explaining risks in an understandable way, aiming to prevent vulnerabilities before they become written code."
      ] },
    skillIds: ["firewall", "encryption", "vulnassessment", "siem", "ssltls", "iam", "vault", "snyk", "problemsolving_skill"] },
  { id: "soc_analyst", areaId: "security", specialtyId: "spec_secops", level: "individual-contributor", reportsTo: "security_manager",
    es: { title: "Analista de SOC (Centro de Operaciones de Seguridad)",
      purpose: "Vigila en tiempo real los sistemas de una empresa para detectar, investigar y responder rápidamente ante posibles amenazas de seguridad. Lo hace porque los ataques pueden ocurrir en cualquier momento, y cuanto más tiempo pase sin ser detectados, mayor es el daño que pueden causar. Su fin es reducir al mínimo el tiempo entre que ocurre un ataque y que alguien lo detecta y responde.",
      responsibilities: [
        "Monitorea alertas de seguridad las 24 horas revisando eventos generados por distintos sistemas, para detectar actividad sospechosa lo antes posible.",
        "Investiga actividad sospechosa en los sistemas analizando registros y patrones de comportamiento, con el fin de determinar si una alerta representa una amenaza real o una falsa alarma.",
        "Escala y coordina la respuesta ante incidentes reales siguiendo el proceso definido por el equipo, buscando contener rápidamente cualquier amenaza confirmada.",
        "Documenta los incidentes de seguridad detectados registrando qué pasó y cómo se resolvió, para que la organización aprenda de cada evento y mejore su capacidad de detección.",
        "Ajusta reglas de detección para reducir falsas alarmas sin perder sensibilidad real, con el objetivo de que el equipo se enfoque en amenazas genuinas en vez de fatigarse con ruido.",
        "Colabora con el equipo de ingeniería de seguridad compartiendo hallazgos de amenazas recurrentes, buscando que se implementen controles que prevengan ese tipo de ataque en el futuro."
      ] },
    en: { title: "SOC Analyst",
      purpose: "Monitors a company's systems in real time to detect, investigate and quickly respond to possible security threats. This matters because attacks can happen at any time, and the longer they go undetected, the greater the damage they can cause. Its purpose is to minimize the time between an attack occurring and someone detecting and responding to it.",
      responsibilities: [
        "Monitors security alerts around the clock by reviewing events generated by different systems, to detect suspicious activity as early as possible.",
        "Investigates suspicious activity across systems by analyzing logs and behavior patterns, in order to determine whether an alert represents a real threat or a false alarm.",
        "Escalates and coordinates response to real incidents following the team's defined process, aiming to quickly contain any confirmed threat.",
        "Documents detected security incidents by recording what happened and how it was resolved, so the organization learns from every event and improves its detection capability.",
        "Tunes detection rules to reduce false alarms without losing real sensitivity, with the goal of the team focusing on genuine threats instead of getting fatigued by noise.",
        "Collaborates with the security engineering team by sharing findings about recurring threats, aiming for controls to be implemented that prevent that type of attack in the future."
      ] },
    skillIds: ["siem", "soc", "malware", "phishing", "splunk", "incidentmgmt", "criticalthinking_skill"] },
  { id: "pentester", areaId: "security", specialtyId: "spec_offensive", level: "individual-contributor", reportsTo: "security_manager",
    es: { title: "Pentester / Hacker Ético",
      purpose: "Intenta 'hackear' de forma autorizada los sistemas de una empresa para encontrar y reportar vulnerabilidades antes de que un atacante real las explote. Lo hace porque la única forma confiable de saber si un sistema realmente resiste un ataque es probarlo con las mismas técnicas que usaría un atacante, en un entorno controlado y con permiso. Su fin es que la empresa corrija sus debilidades reales antes de que alguien con malas intenciones las descubra primero.",
      responsibilities: [
        "Realiza pruebas de penetración en sistemas, redes y aplicaciones siguiendo una metodología estructurada, para encontrar vulnerabilidades explotables de forma sistemática, no al azar.",
        "Identifica y documenta vulnerabilidades de seguridad explicando cómo fueron encontradas y su impacto potencial real, con el fin de que el equipo técnico entienda la gravedad real de cada hallazgo.",
        "Simula ataques reales de forma controlada y autorizada respetando siempre el alcance acordado, buscando obtener evidencia concreta de qué tan lejos podría llegar un atacante real.",
        "Elabora reportes técnicos con recomendaciones de corrección priorizadas por riesgo, para que el equipo de desarrollo sepa exactamente qué corregir primero y cómo hacerlo.",
        "Verifica que las vulnerabilidades reportadas hayan sido corregidas repitiendo las pruebas originales, con el objetivo de confirmar que la corrección realmente cerró el riesgo identificado.",
        "Se mantiene actualizado sobre nuevas técnicas de ataque investigando constantemente, porque las técnicas de ataque evolucionan rápido y una defensa desactualizada deja de ser efectiva."
      ] },
    en: { title: "Penetration Tester / Ethical Hacker",
      purpose: "Tries to 'hack' a company's systems in an authorized way to find and report vulnerabilities before a real attacker exploits them. This matters because the only reliable way to know if a system truly withstands an attack is to test it with the same techniques a real attacker would use, in a controlled, permitted environment. Its purpose is for the company to fix its real weaknesses before someone with bad intentions finds them first.",
      responsibilities: [
        "Performs penetration tests on systems, networks and applications following a structured methodology, to find exploitable vulnerabilities systematically, not randomly.",
        "Identifies and documents security vulnerabilities by explaining how they were found and their real potential impact, so the technical team understands the true severity of each finding.",
        "Simulates real attacks in a controlled, authorized way, always respecting the agreed scope, aiming to gather concrete evidence of how far a real attacker could get.",
        "Produces technical reports with remediation recommendations prioritized by risk, so the development team knows exactly what to fix first and how to do it.",
        "Verifies that reported vulnerabilities have been fixed by re-running the original tests, with the goal of confirming the fix truly closed the identified risk.",
        "Stays up to date on new attack techniques through constant research, because attack techniques evolve fast and an outdated defense stops being effective."
      ] },
    skillIds: ["pentest", "vulnassessment", "nmap", "wireshark", "metasploit", "burpsuite", "kalilinux", "criticalthinking_skill"] },
  { id: "grc_analyst", areaId: "security", specialtyId: "spec_grc", level: "individual-contributor", reportsTo: "security_manager",
    es: { title: "Analista de GRC (Gobierno, Riesgo y Cumplimiento)",
      purpose: "Asegura que la empresa cumpla con las leyes, normas y estándares de seguridad, gestionando los riesgos de forma organizada y documentada. Lo hace porque el incumplimiento de regulaciones de seguridad puede generar multas severas, pérdida de contratos y daño reputacional grave, más allá del riesgo técnico en sí. Su fin es que la empresa pueda demostrar, con evidencia documentada, que gestiona sus riesgos de forma responsable.",
      responsibilities: [
        "Evalúa y documenta riesgos de seguridad priorizándolos según su probabilidad e impacto potencial, para que la organización sepa en qué enfocar sus esfuerzos de mitigación.",
        "Verifica el cumplimiento de normativas como ISO 27001 o GDPR revisando procesos y controles existentes, con el fin de detectar brechas de cumplimiento antes de que las detecte un auditor externo.",
        "Prepara a la empresa para auditorías de seguridad organizando evidencia y documentación necesaria, buscando que el proceso de auditoría sea fluido y sin sorpresas de último momento.",
        "Elabora y mantiene políticas de seguridad actualizándolas conforme cambian las regulaciones o el negocio, para que esas políticas sigan siendo relevantes y aplicables en la práctica.",
        "Capacita a los empleados en cumplimiento y buenas prácticas explicando el porqué de cada norma, con el objetivo de que el cumplimiento se entienda como algo útil, no solo como un trámite burocrático.",
        "Da seguimiento a planes de acción correctivos verificando que las brechas identificadas se cierren en los plazos acordados, buscando que los hallazgos de una auditoría realmente se traduzcan en mejoras."
      ] },
    en: { title: "GRC Analyst",
      purpose: "Ensures the company complies with security laws, rules and standards, managing risks in an organized, documented way. This matters because failing to comply with security regulations can lead to severe fines, lost contracts and serious reputational damage, beyond the technical risk itself. Its purpose is for the company to demonstrate, with documented evidence, that it manages its risks responsibly.",
      responsibilities: [
        "Assesses and documents security risks by prioritizing them according to probability and potential impact, so the organization knows where to focus its mitigation efforts.",
        "Verifies compliance with regulations like ISO 27001 or GDPR by reviewing existing processes and controls, in order to catch compliance gaps before an external auditor does.",
        "Prepares the company for security audits by organizing necessary evidence and documentation, aiming for the audit process to be smooth and free of last-minute surprises.",
        "Drafts and maintains security policies, updating them as regulations or the business change, so those policies stay relevant and applicable in practice.",
        "Trains employees on compliance and best practices by explaining the reasoning behind each rule, with the goal of compliance being understood as useful, not just bureaucratic paperwork.",
        "Tracks corrective action plans by verifying identified gaps are closed within agreed timelines, aiming for audit findings to actually translate into improvements."
      ] },
    skillIds: ["grc", "iso27001", "gdpr", "vulnassessment", "communication_skill", "criticalthinking_skill"] },
  { id: "iam_engineer", areaId: "security", specialtyId: "spec_iam", level: "individual-contributor", reportsTo: "security_manager",
    es: { title: "Ingeniero de Identidad y Accesos (IAM)",
      purpose: "Gestiona quién puede acceder a qué sistemas y datos dentro de una empresa, asegurando que cada persona tenga solo los permisos que necesita. Lo hace porque los permisos excesivos o mal gestionados son una de las causas más comunes de filtraciones de datos y accesos indebidos. Su fin es que el acceso a cada sistema esté siempre justificado, actualizado y sea fácil de auditar.",
      responsibilities: [
        "Diseña e implementa sistemas de gestión de identidad y accesos definiendo roles y permisos claros, para que otorgar o quitar acceso sea un proceso rápido, consistente y auditable.",
        "Configura autenticación multifactor (MFA) e inicio de sesión único simplificando la experiencia del usuario sin sacrificar seguridad, con el fin de reducir el riesgo de cuentas comprometidas.",
        "Revisa y audita permisos de acceso periódicamente detectando accesos que ya no son necesarios, buscando eliminar permisos acumulados que representan un riesgo innecesario.",
        "Automatiza la asignación y revocación de accesos conectando el sistema de identidad con los procesos de recursos humanos, con el objetivo de que un cambio de rol o una salida de la empresa se refleje de inmediato en los accesos.",
        "Investiga accesos indebidos o sospechosos analizando patrones inusuales de uso de credenciales, para detectar posibles cuentas comprometidas antes de que causen daño mayor.",
        "Colabora con otros equipos para definir políticas de acceso balanceando seguridad con productividad, buscando que los controles de seguridad no se conviertan en un obstáculo excesivo para el trabajo diario."
      ] },
    en: { title: "Identity & Access Management (IAM) Engineer",
      purpose: "Manages who can access which systems and data within a company, ensuring each person has only the permissions they need. This matters because excessive or poorly managed permissions are one of the most common causes of data breaches and improper access. Its purpose is for access to every system to always be justified, up to date and easy to audit.",
      responsibilities: [
        "Designs and implements identity and access management systems by defining clear roles and permissions, so granting or revoking access is a fast, consistent, auditable process.",
        "Configures multi-factor authentication (MFA) and single sign-on by simplifying the user experience without sacrificing security, in order to reduce the risk of compromised accounts.",
        "Periodically reviews and audits access permissions by detecting access that's no longer needed, aiming to eliminate accumulated permissions that pose an unnecessary risk.",
        "Automates access provisioning and revocation by connecting the identity system with HR processes, with the goal of a role change or a departure from the company being reflected immediately in access rights.",
        "Investigates improper or suspicious access by analyzing unusual credential usage patterns, to detect possibly compromised accounts before they cause greater damage.",
        "Collaborates with other teams to define access policies by balancing security with productivity, aiming for security controls to not become an excessive obstacle to daily work."
      ] },
    skillIds: ["iam", "mfa", "oauth", "zerotrust", "vault", "problemsolving_skill", "communication_skill"] },

  // ---------- AI/ML ----------
  { id: "director_ai", areaId: "ai", specialtyId: "spec_research", level: "manager", reportsTo: "cto",
    es: { title: "Director de Inteligencia Artificial / Ciencia de Datos",
      purpose: "Lidera la estrategia y los equipos de inteligencia artificial y ciencia de datos, asegurando que los modelos generen valor real para el negocio, no solo resultados técnicamente interesantes. Lo hace porque muchas iniciativas de IA fracasan al quedarse en experimentos aislados sin conexión clara a un problema de negocio real. Su fin es que la inversión en inteligencia artificial se traduzca en decisiones mejores, procesos más eficientes o nuevos productos, de forma medible.",
      responsibilities: [
        "Define la estrategia de IA y machine learning de la empresa identificando dónde puede generar más impacto real, para enfocar recursos limitados en los problemas de negocio más relevantes.",
        "Lidera a los equipos de ML, MLOps e investigación en IA coordinando su trabajo con las prioridades del negocio, buscando que la investigación técnica se traduzca en soluciones aplicables.",
        "Prioriza qué problemas de negocio resolver con IA evaluando factibilidad técnica y valor esperado, con el fin de evitar proyectos de IA que suenan interesantes pero no resuelven nada importante.",
        "Evalúa riesgos éticos y de sesgo en los modelos antes de ponerlos en producción, buscando que los modelos de IA no perpetúen ni amplifiquen discriminación o decisiones injustas.",
        "Gestiona el presupuesto de proyectos de IA priorizando iniciativas según su retorno esperado, para asegurar que la inversión en tecnología de IA se traduzca en resultados de negocio concretos.",
        "Presenta resultados e impacto de IA a otros líderes traduciendo métricas técnicas en términos de negocio, con el objetivo de mantener el apoyo y la inversión continua en las iniciativas de IA."
      ] },
    en: { title: "Director of AI / Data Science",
      purpose: "Leads the AI and data science strategy and teams, ensuring models generate real business value, not just technically interesting results. This matters because many AI initiatives fail by staying isolated experiments without a clear connection to a real business problem. Its purpose is for investment in artificial intelligence to translate into better decisions, more efficient processes, or new products, in a measurable way.",
      responsibilities: [
        "Defines the company's AI and machine learning strategy by identifying where it can generate the most real impact, to focus limited resources on the most relevant business problems.",
        "Leads the ML, MLOps and AI research teams by coordinating their work with business priorities, aiming for technical research to translate into applicable solutions.",
        "Prioritizes which business problems to solve with AI by evaluating technical feasibility and expected value, in order to avoid AI projects that sound interesting but don't solve anything important.",
        "Assesses ethical and bias risks in models before putting them into production, aiming for AI models to not perpetuate or amplify discrimination or unfair decisions.",
        "Manages the budget for AI projects by prioritizing initiatives based on their expected return, to ensure investment in AI technology translates into concrete business results.",
        "Presents AI results and impact to other leaders by translating technical metrics into business terms, with the goal of maintaining ongoing support and investment in AI initiatives."
      ] },
    skillIds: ["leadership_skill", "machinelearning", "roadmap", "stakeholder", "communication_skill", "kpi"] },
  { id: "ml_engineer", areaId: "ai", specialtyId: "spec_ml", level: "individual-contributor", reportsTo: "director_ai",
    es: { title: "Ingeniero de Machine Learning",
      purpose: "Construye, entrena y pone en producción modelos de inteligencia artificial que resuelvan problemas concretos del negocio. Lo hace porque un modelo que funciona bien en un experimento de laboratorio no sirve de nada si no puede integrarse de forma confiable en un sistema real que la empresa use día a día. Su fin es convertir ideas y datos en modelos que efectivamente mejoren un proceso o una decisión del negocio en producción.",
      responsibilities: [
        "Diseña y entrena modelos de machine learning eligiendo el algoritmo adecuado para el problema específico, para lograr el mejor balance entre precisión, velocidad y facilidad de mantenimiento.",
        "Prepara y transforma datos para entrenar modelos (feature engineering) entendiendo el negocio detrás de los datos, con el fin de que el modelo aprenda de información realmente relevante para el problema.",
        "Evalúa la precisión y desempeño de los modelos usando métricas adecuadas al problema de negocio, buscando confirmar que el modelo realmente funciona bien antes de confiar en él.",
        "Pone modelos en producción para que otras aplicaciones los usen, integrándolos con sistemas existentes, con el objetivo de que las predicciones del modelo lleguen realmente a donde se toman decisiones.",
        "Monitorea el desempeño de los modelos en producción detectando cuándo su precisión empieza a degradarse, para actuar antes de que el modelo tome decisiones cada vez peores sin que nadie lo note.",
        "Colabora con científicos de datos e ingenieros de datos coordinando el flujo desde los datos crudos hasta el modelo en producción, buscando que todo el proceso sea reproducible y confiable."
      ] },
    en: { title: "Machine Learning Engineer",
      purpose: "Builds, trains and deploys artificial intelligence models that solve concrete business problems. This matters because a model that works well in a lab experiment is useless if it can't be reliably integrated into a real system the company uses day to day. Its purpose is to turn ideas and data into models that effectively improve a business process or decision in production.",
      responsibilities: [
        "Designs and trains machine learning models by choosing the right algorithm for the specific problem, to achieve the best balance of accuracy, speed and maintainability.",
        "Prepares and transforms data for model training (feature engineering) by understanding the business behind the data, so the model learns from information truly relevant to the problem.",
        "Evaluates model accuracy and performance using metrics appropriate to the business problem, aiming to confirm the model truly works well before relying on it.",
        "Deploys models to production for other applications to use, integrating them with existing systems, with the goal of the model's predictions actually reaching where decisions are made.",
        "Monitors model performance in production by detecting when its accuracy starts degrading, to act before the model makes increasingly worse decisions unnoticed.",
        "Collaborates with data scientists and data engineers by coordinating the flow from raw data to the model in production, aiming for the whole process to be reproducible and reliable."
      ] },
    skillIds: ["machinelearning", "python", "tensorflow", "pytorch", "keras", "featureengineering", "modeltraining", "overfitting"] },
  { id: "ai_research_scientist", areaId: "ai", specialtyId: "spec_research", level: "individual-contributor", reportsTo: "director_ai",
    es: { title: "Científico Investigador en IA (AI Research Scientist)",
      purpose: "Investiga y desarrolla nuevos algoritmos y técnicas de inteligencia artificial, empujando los límites de lo que los modelos pueden hacer más allá de aplicar técnicas ya conocidas. Lo hace porque algunos problemas de negocio no tienen todavía una solución conocida y probada, y requieren explorar enfoques nuevos antes de que puedan convertirse en un producto. Su fin es descubrir y validar nuevas capacidades de IA que eventualmente se conviertan en ventaja competitiva real.",
      responsibilities: [
        "Investiga nuevas técnicas y arquitecturas de modelos de IA leyendo y evaluando publicaciones científicas recientes, para mantener a la empresa cerca del estado del arte en el campo.",
        "Diseña experimentos para probar nuevas hipótesis definiendo con rigor cómo medir si una idea funciona o no, buscando conclusiones confiables en vez de resultados casuales.",
        "Publica o documenta hallazgos de investigación de forma clara y reproducible, con el fin de que el conocimiento generado se pueda reutilizar dentro y fuera del equipo.",
        "Colabora con ingenieros para llevar la investigación a producción, adaptando ideas experimentales a restricciones reales de rendimiento y costo, buscando que la investigación se traduzca en productos reales.",
        "Evalúa avances externos en el campo de la IA analizando qué técnicas nuevas podrían aplicarse a los problemas específicos de la empresa, con el objetivo de no reinventar lo que ya existe.",
        "Explora aplicaciones innovadoras de la IA en la empresa proponiendo casos de uso no evidentes, buscando encontrar oportunidades de negocio que otros equipos no habrían considerado."
      ] },
    en: { title: "AI Research Scientist",
      purpose: "Researches and develops new artificial intelligence algorithms and techniques, pushing the limits of what models can do beyond applying already-known techniques. This matters because some business problems don't yet have a known, proven solution, and require exploring new approaches before they can become a product. Its purpose is to discover and validate new AI capabilities that eventually become a real competitive advantage.",
      responsibilities: [
        "Researches new AI model techniques and architectures by reading and evaluating recent scientific publications, to keep the company close to the state of the art in the field.",
        "Designs experiments to test new hypotheses by rigorously defining how to measure whether an idea works or not, aiming for reliable conclusions instead of chance results.",
        "Publishes or documents research findings clearly and reproducibly, so the knowledge generated can be reused within and outside the team.",
        "Collaborates with engineers to bring research into production, adapting experimental ideas to real performance and cost constraints, aiming for the research to translate into real products.",
        "Evaluates external advances in the AI field by analyzing which new techniques could apply to the company's specific problems, with the goal of not reinventing what already exists.",
        "Explores innovative applications of AI within the company by proposing non-obvious use cases, aiming to find business opportunities other teams wouldn't have considered."
      ] },
    skillIds: ["deeplearning", "neuralnetwork", "pytorch", "criticalthinking_skill", "modeltraining", "llm"] },
  { id: "nlp_engineer", areaId: "ai", specialtyId: "spec_nlp", level: "individual-contributor", reportsTo: "director_ai",
    es: { title: "Ingeniero de NLP / IA Generativa",
      purpose: "Construye sistemas capaces de entender, generar o transformar lenguaje humano (texto o voz), incluyendo soluciones basadas en modelos de lenguaje grandes. Lo hace porque una enorme cantidad de información del negocio (correos, documentos, conversaciones con clientes) existe en forma de texto no estructurado, y hay valor real en poder procesarlo automáticamente. Su fin es que los sistemas de la empresa puedan entender y responder al lenguaje humano de forma útil y confiable.",
      responsibilities: [
        "Diseña y entrena modelos de procesamiento de lenguaje natural adaptados a las necesidades específicas del negocio, para resolver tareas concretas como clasificar, resumir o extraer información de texto.",
        "Construye soluciones basadas en modelos de lenguaje grande (LLM) integrándolos con los datos y sistemas de la empresa, con el fin de que esas soluciones aporten valor específico más allá de lo que ofrece un modelo genérico.",
        "Diseña y optimiza prompts para obtener mejores resultados de los modelos generativos, buscando la forma más efectiva de comunicar una tarea al modelo sin necesidad de reentrenarlo.",
        "Implementa soluciones de búsqueda aumentada (RAG) conectando modelos de lenguaje con fuentes de información propias de la empresa, para que las respuestas generadas se basen en datos reales y actualizados.",
        "Evalúa la calidad y precisión de las respuestas generadas definiendo criterios claros de éxito, con el objetivo de detectar cuándo un modelo genera información incorrecta o poco confiable.",
        "Colabora con producto para definir casos de uso de IA generativa priorizando aquellos con mayor impacto y menor riesgo, buscando adoptar esta tecnología de forma responsable y con valor real."
      ] },
    en: { title: "NLP / Generative AI Engineer",
      purpose: "Builds systems capable of understanding, generating or transforming human language (text or speech), including solutions based on large language models. This matters because a huge amount of business information (emails, documents, customer conversations) exists as unstructured text, and there's real value in being able to process it automatically. Its purpose is for the company's systems to understand and respond to human language usefully and reliably.",
      responsibilities: [
        "Designs and trains natural language processing models tailored to specific business needs, to solve concrete tasks like classifying, summarizing or extracting information from text.",
        "Builds solutions based on large language models (LLMs) by integrating them with the company's data and systems, so those solutions add specific value beyond what a generic model offers.",
        "Designs and optimizes prompts to get better results from generative models, seeking the most effective way to communicate a task to the model without needing to retrain it.",
        "Implements retrieval-augmented generation (RAG) solutions by connecting language models with the company's own information sources, so generated responses are grounded in real, current data.",
        "Evaluates the quality and accuracy of generated responses by defining clear success criteria, with the goal of detecting when a model generates incorrect or unreliable information.",
        "Collaborates with product to define generative AI use cases by prioritizing those with the highest impact and lowest risk, aiming to adopt this technology responsibly and with real value."
      ] },
    skillIds: ["nlp", "llm", "genai", "promptengineering", "rag", "finetuning", "langchain", "nltk_spacy", "huggingface"] },
  { id: "cv_engineer", areaId: "ai", specialtyId: "spec_cv", level: "individual-contributor", reportsTo: "director_ai",
    es: { title: "Ingeniero de Visión por Computador",
      purpose: "Construye sistemas de inteligencia artificial capaces de interpretar imágenes o video, como reconocer objetos, rostros o texto en fotografías. Lo hace porque muchos procesos de negocio dependen de información visual (inspección de calidad, seguridad, atención al cliente) que hasta hace poco solo un humano podía interpretar. Su fin es automatizar tareas de análisis visual con precisión suficiente para confiar en ellas en procesos reales del negocio.",
      responsibilities: [
        "Diseña y entrena modelos de visión por computador seleccionando la arquitectura adecuada según el tipo de imagen y tarea, para lograr precisión suficiente para el caso de uso específico.",
        "Procesa y etiqueta grandes conjuntos de imágenes asegurando la calidad y consistencia de las etiquetas, con el fin de que el modelo aprenda de datos correctos y no de errores humanos en el etiquetado.",
        "Optimiza modelos para que funcionen en tiempo real ajustando su complejidad según el hardware disponible, buscando que la solución sea útil en la práctica, no solo precisa en un laboratorio.",
        "Integra modelos de visión en aplicaciones o dispositivos conectándolos con cámaras o sistemas existentes, con el objetivo de que el análisis visual se incorpore de forma fluida a un proceso de negocio real.",
        "Evalúa la precisión de los modelos en distintos escenarios (condiciones de luz, ángulos, calidad de imagen), para confirmar que el modelo funciona de forma confiable más allá de las condiciones ideales de prueba.",
        "Investiga nuevas técnicas de reconocimiento visual evaluando su aplicabilidad a los problemas específicos de la empresa, buscando mejorar continuamente la precisión y eficiencia de las soluciones existentes."
      ] },
    en: { title: "Computer Vision Engineer",
      purpose: "Builds artificial intelligence systems capable of interpreting images or video, such as recognizing objects, faces or text in photographs. This matters because many business processes depend on visual information (quality inspection, security, customer service) that until recently only a human could interpret. Its purpose is to automate visual analysis tasks with enough accuracy to be trusted in real business processes.",
      responsibilities: [
        "Designs and trains computer vision models by selecting the right architecture for the image type and task, to achieve sufficient accuracy for the specific use case.",
        "Processes and labels large image datasets by ensuring label quality and consistency, so the model learns from correct data rather than human labeling errors.",
        "Optimizes models to run in real time by adjusting their complexity based on available hardware, aiming for the solution to be useful in practice, not just accurate in a lab.",
        "Integrates vision models into applications or devices by connecting them with cameras or existing systems, with the goal of visual analysis smoothly becoming part of a real business process.",
        "Evaluates model accuracy across different scenarios (lighting conditions, angles, image quality), to confirm the model works reliably beyond ideal test conditions.",
        "Researches new visual recognition techniques by evaluating their applicability to the company's specific problems, aiming to continuously improve the accuracy and efficiency of existing solutions."
      ] },
    skillIds: ["computervision", "deeplearning", "pytorch", "tensorflow", "opencv", "modeltraining"] },
  { id: "mlops_engineer", areaId: "ai", specialtyId: "spec_mlops", level: "individual-contributor", reportsTo: "director_ai",
    es: { title: "Ingeniero de MLOps",
      purpose: "Asegura que los modelos de inteligencia artificial funcionen de forma confiable en producción y se puedan actualizar y monitorear fácilmente. Lo hace porque un modelo de IA no es un producto terminado una sola vez, sino un sistema que necesita mantenimiento continuo a medida que los datos del mundo real cambian. Su fin es que llevar un modelo de un experimento a producción, y mantenerlo ahí, sea un proceso confiable y repetible, no un esfuerzo heroico cada vez.",
      responsibilities: [
        "Automatiza el proceso de entrenar, probar y desplegar modelos construyendo pipelines reproducibles, para reducir el tiempo y el riesgo de poner un nuevo modelo en producción.",
        "Monitorea el desempeño y la degradación de modelos en producción detectando cuándo un modelo empieza a perder precisión, con el fin de actuar antes de que sus predicciones se vuelvan poco confiables.",
        "Gestiona versiones de modelos y de datos manteniendo trazabilidad de qué datos entrenaron cada versión, buscando poder reproducir o revertir un modelo si algo sale mal.",
        "Construye pipelines reproducibles de machine learning documentando cada paso del proceso, con el objetivo de que cualquier miembro del equipo pueda reentrenar un modelo de forma consistente.",
        "Colabora con ingenieros de datos y de ML ajustando la infraestructura a las necesidades específicas de cada proyecto, buscando que el proceso de MLOps facilite el trabajo en vez de burocratizarlo.",
        "Optimiza el uso de recursos de cómputo para entrenar modelos balanceando velocidad de entrenamiento contra costo, para que la experimentación con IA sea sostenible a largo plazo."
      ] },
    en: { title: "MLOps Engineer",
      purpose: "Ensures artificial intelligence models run reliably in production and can be easily updated and monitored. This matters because an AI model isn't a one-time finished product, but a system that needs ongoing maintenance as real-world data changes. Its purpose is for taking a model from experiment to production, and keeping it there, to be a reliable, repeatable process, not a heroic effort every time.",
      responsibilities: [
        "Automates the process of training, testing and deploying models by building reproducible pipelines, to reduce the time and risk of putting a new model into production.",
        "Monitors performance and drift of models in production by detecting when a model starts losing accuracy, in order to act before its predictions become unreliable.",
        "Manages model and data versioning by maintaining traceability of which data trained each version, aiming to be able to reproduce or roll back a model if something goes wrong.",
        "Builds reproducible machine learning pipelines by documenting every step of the process, with the goal of any team member being able to retrain a model consistently.",
        "Collaborates with data and ML engineers by adjusting infrastructure to each project's specific needs, aiming for the MLOps process to ease work instead of bureaucratizing it.",
        "Optimizes compute resource usage for model training by balancing training speed against cost, so AI experimentation is sustainable in the long run."
      ] },
    skillIds: ["mlops", "docker", "kubernetes", "cicd", "monitoring", "grafana", "modeltraining"] }
]);
window.ROLES = ROLES;
