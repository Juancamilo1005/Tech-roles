// Cargos - Parte 5: Diseño UX/UI, Soporte IT & Help Desk, Gestión de Proyectos & Programas
ROLES = ROLES.concat([
  // ---------- UX ----------
  { id: "head_of_design", areaId: "ux", specialtyId: "spec_designleadership", level: "executive", reportsTo: null,
    es: { title: "Head of Design / VP of Design",
      purpose: "Lidera la visión y estrategia de diseño de la organización, asegurando que los productos ofrezcan experiencias consistentes, usables y atractivas. Lo hace porque, sin liderazgo de diseño centralizado, cada equipo termina resolviendo problemas de experiencia de usuario de forma distinta, generando un producto que se siente fragmentado. Su fin es que el diseño sea reconocido dentro de la empresa como una función estratégica que impulsa el negocio, no solo como estética aplicada al final.",
      responsibilities: [
        "Define la visión y estándares de diseño de la empresa articulando principios claros, para que cualquier equipo de diseño tome decisiones consistentes sin necesidad de aprobación constante.",
        "Lidera al equipo de diseñadores UX/UI e investigadores desarrollando su capacidad técnica y de negocio, buscando un equipo de diseño maduro capaz de influir en decisiones estratégicas.",
        "Asegura la coherencia del sistema de diseño en todos los productos supervisando su evolución y adopción, con el fin de que la marca se perciba como una sola experiencia coherente, no partes desconectadas.",
        "Colabora con producto y tecnología en la estrategia general aportando la perspectiva del usuario desde etapas tempranas, buscando que las decisiones de negocio consideren el impacto real en la experiencia de las personas.",
        "Gestiona el desarrollo profesional del equipo de diseño mediante mentoría y oportunidades de crecimiento, con el objetivo de retener y fortalecer el talento de diseño de la organización.",
        "Presenta el impacto del diseño a la alta dirección conectando decisiones de diseño con resultados de negocio medibles, para consolidar el diseño como una inversión estratégica, no un gasto opcional."
      ] },
    en: { title: "Head of Design / VP of Design",
      purpose: "Leads the organization's design vision and strategy, ensuring products offer consistent, usable and attractive experiences. This matters because without centralized design leadership, each team ends up solving user experience problems differently, resulting in a product that feels fragmented. Its purpose is for design to be recognized within the company as a strategic function that drives the business, not just aesthetics applied at the end.",
      responsibilities: [
        "Defines the company's design vision and standards by articulating clear principles, so any design team makes consistent decisions without needing constant approval.",
        "Leads the team of UX/UI designers and researchers by developing their technical and business capability, aiming for a mature design team able to influence strategic decisions.",
        "Ensures design system consistency across all products by overseeing its evolution and adoption, so the brand is perceived as one coherent experience, not disconnected parts.",
        "Collaborates with product and technology on overall strategy by bringing the user's perspective in from early stages, aiming for business decisions to account for the real impact on people's experience.",
        "Manages the professional development of the design team through mentorship and growth opportunities, with the goal of retaining and strengthening the organization's design talent.",
        "Presents the impact of design to senior leadership by connecting design decisions with measurable business outcomes, to establish design as a strategic investment, not an optional expense."
      ] },
    skillIds: ["leadership_skill", "designsystem", "ux", "ui", "stakeholder", "communication_skill"] },
  { id: "ux_researcher", areaId: "ux", specialtyId: "spec_uxr", level: "individual-contributor", reportsTo: "head_of_design",
    es: { title: "Investigador UX (UX Researcher)",
      purpose: "Entiende a fondo las necesidades, comportamientos y frustraciones de los usuarios reales, para guiar las decisiones de diseño y producto con evidencia en vez de opiniones. Lo hace porque los equipos internos, al estar tan cerca del producto, tienden a perder la perspectiva de un usuario nuevo y a asumir cosas que no siempre son ciertas. Su fin es que las decisiones de producto y diseño se basen en cómo realmente piensan y actúan los usuarios, no en suposiciones internas.",
      responsibilities: [
        "Planifica y realiza entrevistas y pruebas de usabilidad con usuarios diseñando guías que evitan sesgar las respuestas, para obtener información genuina sobre su comportamiento y necesidades reales.",
        "Analiza datos cualitativos y cuantitativos sobre el comportamiento de usuarios combinando ambos enfoques, con el fin de entender no solo qué hacen los usuarios sino también por qué lo hacen.",
        "Crea perfiles de usuario (personas) y mapas de recorrido (user journeys) basados en investigación real, buscando que todo el equipo comparta una comprensión común y precisa del usuario.",
        "Presenta hallazgos e insights a equipos de diseño y producto de forma clara y accionable, con el objetivo de que la investigación realmente influya en las decisiones que se toman después.",
        "Valida hipótesis de diseño antes de construir soluciones probando conceptos con usuarios reales, buscando evitar invertir tiempo de desarrollo en ideas que los usuarios no entenderían o no querrían usar.",
        "Recomienda mejoras basadas en la investigación priorizando aquellas con mayor impacto potencial en la experiencia del usuario, para que los hallazgos se traduzcan en cambios concretos al producto."
      ] },
    en: { title: "UX Researcher",
      purpose: "Deeply understands the needs, behaviors and frustrations of real users, to guide design and product decisions with evidence instead of opinions. This matters because internal teams, being so close to the product, tend to lose the perspective of a new user and assume things that aren't always true. Its purpose is for product and design decisions to be based on how users truly think and act, not internal assumptions.",
      responsibilities: [
        "Plans and conducts interviews and usability tests with users by designing guides that avoid biasing responses, to get genuine information about their real behavior and needs.",
        "Analyzes qualitative and quantitative data on user behavior by combining both approaches, in order to understand not just what users do but also why they do it.",
        "Creates user personas and user journey maps based on real research, aiming for the whole team to share a common, accurate understanding of the user.",
        "Presents findings and insights to design and product teams clearly and actionably, with the goal of the research actually influencing the decisions made afterward.",
        "Validates design hypotheses before building solutions by testing concepts with real users, aiming to avoid investing development time in ideas users wouldn't understand or want to use.",
        "Recommends improvements based on research by prioritizing those with the greatest potential impact on user experience, so findings translate into concrete product changes."
      ] },
    skillIds: ["usabilitytesting", "persona", "userjourney", "criticalthinking_skill", "communication_skill"] },
  { id: "ui_designer", areaId: "ux", specialtyId: "spec_ui", level: "individual-contributor", reportsTo: "head_of_design",
    es: { title: "Diseñador UI (UI Designer)",
      purpose: "Diseña la apariencia visual de las interfaces (colores, tipografía, íconos, espacios) para que sean atractivas, claras y coherentes con la marca. Lo hace porque la primera impresión de un producto es visual, y una interfaz desordenada o inconsistente genera desconfianza incluso si la funcionalidad detrás es sólida. Su fin es que cada pantalla comunique visualmente qué se puede hacer en ella y refuerce la identidad de marca de forma consistente.",
      responsibilities: [
        "Diseña pantallas visualmente atractivas y coherentes con la marca aplicando principios de jerarquía visual, para guiar la atención del usuario hacia lo más importante de cada pantalla.",
        "Aplica y mantiene el sistema de diseño de la empresa reutilizando componentes ya definidos, con el fin de que el producto se vea consistente sin reinventar el diseño en cada pantalla nueva.",
        "Crea íconos, ilustraciones y otros elementos visuales asegurando que encajen con el estilo general de la marca, buscando reforzar una identidad visual reconocible y coherente.",
        "Asegura consistencia visual entre distintas plataformas (web, móvil) adaptando el diseño a las particularidades de cada una, con el objetivo de que la marca se sienta igual sin importar dónde se use el producto.",
        "Colabora con desarrolladores frontend para implementar los diseños revisando el resultado final contra el diseño original, buscando que lo construido refleje fielmente lo diseñado.",
        "Itera diseños según retroalimentación de usuarios y del equipo ajustando decisiones visuales con datos reales, para mejorar continuamente la calidad visual del producto."
      ] },
    en: { title: "UI Designer",
      purpose: "Designs the visual appearance of interfaces (colors, typography, icons, spacing) so they're attractive, clear and consistent with the brand. This matters because a product's first impression is visual, and a cluttered or inconsistent interface breeds distrust even if the functionality behind it is solid. Its purpose is for every screen to visually communicate what can be done on it and consistently reinforce brand identity.",
      responsibilities: [
        "Designs visually attractive screens consistent with the brand by applying visual hierarchy principles, to guide the user's attention toward what matters most on each screen.",
        "Applies and maintains the company's design system by reusing already-defined components, so the product looks consistent without reinventing the design on every new screen.",
        "Creates icons, illustrations and other visual elements by ensuring they fit the brand's overall style, aiming to reinforce a recognizable, coherent visual identity.",
        "Ensures visual consistency across different platforms (web, mobile) by adapting the design to each one's particularities, with the goal of the brand feeling the same regardless of where the product is used.",
        "Collaborates with frontend developers to implement designs by reviewing the final result against the original design, aiming for what's built to faithfully reflect what was designed.",
        "Iterates designs based on user and team feedback by adjusting visual decisions with real data, to continuously improve the product's visual quality."
      ] },
    skillIds: ["ui", "figma", "designsystem", "responsivedesign", "wireframe"] },
  { id: "product_designer", areaId: "ux", specialtyId: "spec_productdesign", level: "individual-contributor", reportsTo: "head_of_design",
    es: { title: "Diseñador de Producto (Product Designer)",
      purpose: "Combina investigación, UX y UI para diseñar soluciones completas de producto, desde entender el problema hasta definir la interfaz final. Lo hace porque separar completamente la investigación, el flujo y el diseño visual en personas distintas puede generar soluciones desconectadas entre sí; combinarlas en un solo rol asegura coherencia de principio a fin. Su fin es que la solución final resuelva realmente el problema del usuario y se sienta como una experiencia cuidada y coherente.",
      responsibilities: [
        "Investiga y entiende el problema del usuario a resolver antes de proponer cualquier solución, para evitar diseñar una respuesta a un problema mal entendido o supuesto.",
        "Diseña flujos completos de la experiencia de usuario considerando cada paso del recorrido, buscando que la solución completa tenga sentido de principio a fin, no solo pantalla por pantalla.",
        "Crea wireframes y prototipos interactivos para comunicar y probar ideas rápidamente, con el fin de validar conceptos antes de invertir tiempo en el diseño visual final.",
        "Diseña la interfaz visual final de las funciones aplicando principios de UI y el sistema de diseño existente, buscando una experiencia atractiva y coherente con el resto del producto.",
        "Valida soluciones con usuarios antes de construirlas realizando pruebas rápidas de concepto, con el objetivo de detectar problemas de diseño cuando todavía son baratos de corregir.",
        "Colabora de cerca con producto e ingeniería durante todo el proceso, para que las restricciones técnicas y de negocio se consideren desde el diseño y no como ajustes forzados al final."
      ] },
    en: { title: "Product Designer",
      purpose: "Combines research, UX and UI to design complete product solutions, from understanding the problem to defining the final interface. This matters because completely separating research, flow and visual design into different people can produce disconnected solutions; combining them into one role ensures coherence from start to finish. Its purpose is for the final solution to truly solve the user's problem and feel like a thoughtful, coherent experience.",
      responsibilities: [
        "Researches and understands the user problem to solve before proposing any solution, to avoid designing an answer to a poorly understood or assumed problem.",
        "Designs complete user experience flows by considering every step of the journey, aiming for the whole solution to make sense from start to finish, not just screen by screen.",
        "Creates wireframes and interactive prototypes to communicate and test ideas quickly, in order to validate concepts before investing time in final visual design.",
        "Designs the final visual interface of features by applying UI principles and the existing design system, aiming for an experience that's attractive and consistent with the rest of the product.",
        "Validates solutions with users before building them by running quick concept tests, with the goal of catching design problems while they're still cheap to fix.",
        "Collaborates closely with product and engineering throughout the process, so technical and business constraints are considered from the design stage, not as forced adjustments at the end."
      ] },
    skillIds: ["ux", "ui", "prototype", "wireframe", "figma", "usabilitytesting", "criticalthinking_skill"] },
  { id: "ux_writer", areaId: "ux", specialtyId: "spec_uxwriting", level: "individual-contributor", reportsTo: "head_of_design",
    es: { title: "UX Writer",
      purpose: "Escribe los textos de una interfaz (botones, mensajes, instrucciones) para que sean claros, útiles y coherentes con la voz de la marca. Lo hace porque un texto confuso o mal escrito puede arruinar una interfaz visualmente perfecta, generando errores de uso o desconfianza en el usuario. Su fin es que las palabras dentro del producto ayuden al usuario a entender qué hacer y qué esperar en cada momento, sin fricción ni ambigüedad.",
      responsibilities: [
        "Escribe textos claros y concisos para interfaces digitales priorizando la comprensión rápida sobre la elegancia literaria, para que el usuario entienda de inmediato qué hacer en cada pantalla.",
        "Define el tono y voz de la marca en los productos adaptándolo al contexto de cada mensaje, buscando que la marca se sienta humana y consistente en cada punto de contacto.",
        "Revisa y mejora mensajes de error y ayuda al usuario explicando qué pasó y qué hacer a continuación, con el fin de convertir momentos frustrantes en experiencias manejables.",
        "Colabora con diseñadores UX/UI en el flujo completo participando desde etapas tempranas del diseño, buscando que el texto y el diseño visual trabajen juntos, no que el texto se agregue al final.",
        "Realiza pruebas para validar la claridad de los textos observando si los usuarios realmente entienden lo que se quiso comunicar, para corregir textos que parecen claros para el equipo pero no para el usuario.",
        "Mantiene guías de estilo y vocabulario del producto documentando decisiones de lenguaje, con el objetivo de que cualquier persona que escriba para el producto mantenga la misma voz consistente."
      ] },
    en: { title: "UX Writer",
      purpose: "Writes an interface's text (buttons, messages, instructions) so it's clear, useful and consistent with the brand's voice. This matters because confusing or poorly written text can ruin a visually perfect interface, causing usage errors or user distrust. Its purpose is for the words within the product to help the user understand what to do and what to expect at every moment, without friction or ambiguity.",
      responsibilities: [
        "Writes clear, concise text for digital interfaces by prioritizing quick understanding over literary elegance, so the user immediately understands what to do on each screen.",
        "Defines the brand's tone and voice within products by adapting it to each message's context, aiming for the brand to feel human and consistent at every touchpoint.",
        "Reviews and improves error messages and user help text by explaining what happened and what to do next, in order to turn frustrating moments into manageable experiences.",
        "Collaborates with UX/UI designers throughout the flow by participating from early design stages, aiming for text and visual design to work together, not have text bolted on at the end.",
        "Runs tests to validate the clarity of the text by observing whether users truly understand what was meant to be communicated, to fix text that seems clear to the team but not to the user.",
        "Maintains the product's style and vocabulary guides by documenting language decisions, with the goal of anyone writing for the product keeping the same consistent voice."
      ] },
    skillIds: ["ux", "communication_skill", "usabilitytesting"] },
  { id: "design_system_manager", areaId: "ux", specialtyId: "spec_designsystems", level: "individual-contributor", reportsTo: "head_of_design",
    es: { title: "Gerente de Sistema de Diseño (Design System Manager)",
      purpose: "Construye y mantiene la biblioteca compartida de componentes y reglas visuales que aseguran consistencia en todos los productos de la empresa. Lo hace porque, sin un sistema de diseño central, cada equipo termina creando ligeramente distinto un mismo componente (un botón, un formulario), desperdiciando tiempo y generando inconsistencia visible para el usuario. Su fin es que diseñar y desarrollar nuevas pantallas sea más rápido y consistente al reutilizar piezas ya probadas.",
      responsibilities: [
        "Diseña y mantiene los componentes del sistema de diseño asegurando que cubran los casos de uso reales de los equipos de producto, para que el sistema sea realmente útil y no solo una biblioteca teórica.",
        "Documenta reglas de uso para diseñadores y desarrolladores explicando cuándo y cómo usar cada componente, con el fin de reducir ambigüedad y usos incorrectos del sistema.",
        "Coordina la adopción del sistema entre distintos equipos identificando resistencias y necesidades particulares, buscando que la adopción sea real y no solo declarada en el papel.",
        "Recoge retroalimentación para mejorar los componentes existentes escuchando a quienes los usan a diario, con el objetivo de que el sistema evolucione según necesidades reales, no supuestas.",
        "Asegura la accesibilidad de los componentes del sistema aplicando estándares reconocidos desde el diseño, para que cualquier producto construido con el sistema sea accesible por defecto.",
        "Sincroniza el sistema de diseño entre Figma y el código verificando que ambos se mantengan alineados, buscando que lo que los diseñadores ven en Figma sea exactamente lo que los desarrolladores implementan."
      ] },
    en: { title: "Design System Manager",
      purpose: "Builds and maintains the shared library of components and visual rules that ensure consistency across all of the company's products. This matters because without a central design system, each team ends up building a slightly different version of the same component (a button, a form), wasting time and creating inconsistency visible to the user. Its purpose is for designing and developing new screens to be faster and more consistent by reusing already-tested pieces.",
      responsibilities: [
        "Designs and maintains the design system's components by ensuring they cover product teams' real use cases, so the system is genuinely useful, not just a theoretical library.",
        "Documents usage rules for designers and developers by explaining when and how to use each component, in order to reduce ambiguity and incorrect uses of the system.",
        "Coordinates the system's adoption across different teams by identifying resistance and specific needs, aiming for adoption to be real, not just declared on paper.",
        "Gathers feedback to improve existing components by listening to those who use them daily, with the goal of the system evolving based on real, not assumed, needs.",
        "Ensures the accessibility of the system's components by applying recognized standards from the design stage, so any product built with the system is accessible by default.",
        "Syncs the design system between Figma and code by verifying both stay aligned, aiming for what designers see in Figma to be exactly what developers implement."
      ] },
    skillIds: ["designsystem", "figma", "accessibility", "ui", "communication_skill"] },

  // ---------- IT SUPPORT ----------
  { id: "it_operations_manager", areaId: "itsupport", specialtyId: "spec_itops", level: "manager", reportsTo: "cto",
    es: { title: "Gerente de Operaciones de IT",
      purpose: "Lidera el área de soporte técnico y operaciones de IT, asegurando que los empleados de la empresa cuenten con la tecnología que necesitan para trabajar. Lo hace porque, sin equipos y sistemas internos funcionando bien, ningún otro equipo de la empresa puede hacer su trabajo de forma eficiente, aunque esta función suele ser invisible cuando todo funciona bien. Su fin es que la tecnología interna nunca sea un obstáculo para que los empleados hagan su trabajo.",
      responsibilities: [
        "Lidera al equipo de soporte técnico (help desk y soporte especializado) definiendo niveles de servicio claros, para que los empleados sepan qué esperar y en cuánto tiempo se resolverá su solicitud.",
        "Define procesos y estándares de atención a usuarios internos estableciendo prioridades claras según impacto, con el fin de resolver primero lo que más afecta la productividad de la empresa.",
        "Gestiona el inventario de equipos y licencias de software controlando costos y cumplimiento, buscando evitar tanto gastos innecesarios como el uso de software sin licencia adecuada.",
        "Supervisa la resolución de incidentes técnicos internos revisando tiempos y calidad de respuesta, con el objetivo de mejorar continuamente la experiencia de los empleados con el soporte de IT.",
        "Gestiona proveedores de tecnología y servicios de IT negociando condiciones favorables, para asegurar buen servicio y buen costo en los servicios contratados externamente.",
        "Reporta métricas de servicio a otros líderes mostrando tendencias y áreas de mejora, buscando que el área de soporte IT sea vista como un servicio de valor, no solo un costo operativo."
      ] },
    en: { title: "IT Operations Manager",
      purpose: "Leads the technical support and IT operations area, ensuring the company's employees have the technology they need to work. This matters because without internal equipment and systems working well, no other team in the company can do its job efficiently, even though this function is often invisible when everything works well. Its purpose is for internal technology to never be an obstacle to employees doing their work.",
      responsibilities: [
        "Leads the technical support team (help desk and specialized support) by defining clear service levels, so employees know what to expect and how long their request will take to resolve.",
        "Defines processes and standards for internal user support by establishing clear priorities based on impact, in order to resolve first what most affects the company's productivity.",
        "Manages equipment inventory and software licenses by controlling costs and compliance, aiming to avoid both unnecessary spending and use of improperly licensed software.",
        "Oversees resolution of internal technical incidents by reviewing response times and quality, with the goal of continuously improving employees' experience with IT support.",
        "Manages technology vendors and IT services by negotiating favorable terms, to ensure good service and good cost on externally contracted services.",
        "Reports service metrics to other leaders by showing trends and areas for improvement, aiming for the IT support area to be seen as a valuable service, not just an operating cost."
      ] },
    skillIds: ["leadership_skill", "kpi", "incidentmgmt", "communication_skill"] },
  { id: "it_support_specialist_l3", areaId: "itsupport", specialtyId: "spec_itspecialist", level: "individual-contributor", reportsTo: "it_operations_manager",
    es: { title: "Especialista de Soporte IT (Nivel 3)",
      purpose: "Resuelve los problemas técnicos más complejos que no pudieron solucionarse en los niveles anteriores de soporte, profundizando en la causa raíz. Lo hace porque algunos problemas requieren conocimiento técnico profundo que un técnico de primer o segundo nivel no tiene, y sin ese nivel especializado, esos problemas quedarían sin resolver o mal resueltos con soluciones temporales. Su fin es cerrar definitivamente los problemas técnicos más difíciles, no solo mitigarlos temporalmente.",
      responsibilities: [
        "Resuelve incidentes técnicos complejos escalados por otros niveles investigando a fondo hasta encontrar la causa raíz, para evitar que el mismo problema vuelva a aparecer poco después.",
        "Diagnostica problemas de servidores, redes o aplicaciones internas usando herramientas especializadas de diagnóstico, buscando identificar con precisión dónde está fallando el sistema.",
        "Documenta soluciones para casos recurrentes creando artículos de conocimiento reutilizables, con el fin de que niveles de soporte más básicos puedan resolver ese problema por su cuenta en el futuro.",
        "Colabora con proveedores externos en la resolución de problemas cuando la causa está fuera del control directo de la empresa, buscando una solución completa aunque involucre a terceros.",
        "Propone mejoras a la infraestructura interna basadas en patrones de problemas recurrentes, con el objetivo de prevenir incidentes futuros en vez de solo reaccionar a ellos.",
        "Capacita a los niveles de soporte más básicos compartiendo conocimiento técnico de forma accesible, buscando elevar la capacidad de resolución de todo el equipo de soporte, no solo la propia."
      ] },
    en: { title: "IT Support Specialist (Level 3)",
      purpose: "Resolves the most complex technical problems that couldn't be solved at earlier support levels, digging into the root cause. This matters because some problems require deep technical knowledge a first- or second-level technician doesn't have, and without that specialized level, those problems would go unsolved or be poorly patched with temporary fixes. Its purpose is to definitively close the hardest technical problems, not just temporarily mitigate them.",
      responsibilities: [
        "Resolves complex technical incidents escalated from other levels by thoroughly investigating until finding the root cause, to prevent the same problem from reappearing shortly after.",
        "Diagnoses problems with servers, networks or internal applications using specialized diagnostic tools, aiming to precisely identify where the system is failing.",
        "Documents solutions for recurring cases by creating reusable knowledge articles, so more basic support levels can resolve that problem on their own in the future.",
        "Collaborates with external vendors on problem resolution when the cause is outside the company's direct control, aiming for a complete solution even when it involves third parties.",
        "Proposes improvements to internal infrastructure based on recurring problem patterns, with the goal of preventing future incidents instead of only reacting to them.",
        "Trains more basic support levels by sharing technical knowledge accessibly, aiming to raise the resolution capability of the whole support team, not just their own."
      ] },
    skillIds: ["problemsolving_skill", "linux", "monitoring", "communication_skill"] },
  { id: "desktop_support_l2", areaId: "itsupport", specialtyId: "spec_desktop", level: "individual-contributor", reportsTo: "it_support_specialist_l3",
    es: { title: "Técnico de Soporte de Escritorio (Nivel 2)",
      purpose: "Brinda soporte técnico presencial o remoto más detallado a los empleados, resolviendo problemas de hardware, software y configuración. Lo hace porque muchos problemas técnicos de los empleados requieren más tiempo o profundidad de lo que un primer contacto de mesa de ayuda puede resolver en una sola llamada. Su fin es que los problemas técnicos de los empleados se resuelvan de forma completa, sin dejarlos con soluciones parciales que vuelven a fallar.",
      responsibilities: [
        "Instala y configura equipos, software y periféricos siguiendo estándares definidos por la empresa, para que cada equipo nuevo funcione correctamente desde el primer día de uso.",
        "Diagnostica y resuelve problemas técnicos de computadores investigando más allá del síntoma reportado, buscando identificar y corregir la causa real del problema.",
        "Da seguimiento a tickets de soporte de mayor complejidad manteniendo comunicación clara con el usuario afectado, con el fin de que la persona sepa en todo momento el estado de su solicitud.",
        "Configura accesos y permisos para nuevos empleados coordinando con IAM y recursos humanos, buscando que un nuevo empleado pueda empezar a trabajar sin demoras innecesarias.",
        "Da mantenimiento preventivo a los equipos revisando su estado antes de que fallen, con el objetivo de reducir la cantidad de incidentes inesperados que afectan a los empleados.",
        "Escala casos que requieran un nivel de soporte más especializado reconociendo los límites de su propio conocimiento, para que el problema llegue rápido a quien puede resolverlo de fondo."
      ] },
    en: { title: "Desktop Support Technician (Level 2)",
      purpose: "Provides more detailed in-person or remote technical support to employees, resolving hardware, software and configuration issues. This matters because many employee technical problems require more time or depth than a first help desk contact can resolve in a single call. Its purpose is for employees' technical problems to be fully resolved, without leaving them with partial fixes that fail again.",
      responsibilities: [
        "Installs and configures equipment, software and peripherals following company-defined standards, so every new device works correctly from the first day of use.",
        "Diagnoses and resolves technical computer problems by investigating beyond the reported symptom, aiming to identify and fix the problem's real cause.",
        "Follows up on more complex support tickets by maintaining clear communication with the affected user, so the person always knows the status of their request.",
        "Configures access and permissions for new employees by coordinating with IAM and HR, aiming for a new employee to start working without unnecessary delays.",
        "Performs preventive maintenance on equipment by checking its condition before it fails, with the goal of reducing the number of unexpected incidents affecting employees.",
        "Escalates cases requiring a more specialized support level by recognizing the limits of their own knowledge, so the problem quickly reaches whoever can solve it thoroughly."
      ] },
    skillIds: ["problemsolving_skill", "communication_skill", "vm"] },
  { id: "help_desk_l1", areaId: "itsupport", specialtyId: "spec_helpdesk", level: "individual-contributor", reportsTo: "desktop_support_l2",
    es: { title: "Técnico de Mesa de Ayuda (Nivel 1)",
      purpose: "Es el primer punto de contacto para resolver problemas técnicos básicos y comunes que reportan los empleados de una empresa. Lo hace porque la mayoría de los problemas técnicos diarios son repetitivos y sencillos de resolver, y filtrarlos en un primer nivel evita saturar a los especialistas con consultas que no requieren su nivel de experiencia. Su fin es resolver rápido lo simple y dirigir eficientemente lo complejo a quien puede resolverlo.",
      responsibilities: [
        "Atiende solicitudes y reportes de problemas técnicos básicos respondiendo de forma oportuna y amable, para que los empleados sientan que su problema se está atendiendo desde el primer contacto.",
        "Registra y clasifica tickets de soporte documentando información relevante desde el inicio, con el fin de que, si el caso se escala, la siguiente persona no tenga que empezar de cero.",
        "Resuelve problemas comunes como restablecer contraseñas o configurar correo siguiendo procedimientos establecidos, buscando cerrar la mayoría de solicitudes sin necesidad de escalarlas.",
        "Guía a los usuarios paso a paso en soluciones simples explicando de forma clara y sin tecnicismos, con el objetivo de que la persona pueda resolver el problema por sí misma si vuelve a ocurrir.",
        "Escala casos complejos a niveles superiores de soporte reconociendo cuándo un problema excede su nivel de conocimiento, para que la resolución no se retrase por intentar resolver algo fuera de su alcance.",
        "Da seguimiento al estado de los tickets abiertos asegurando que ninguna solicitud quede olvidada, buscando mantener la confianza de los empleados en que sus problemas serán atendidos."
      ] },
    en: { title: "Help Desk Technician (Level 1)",
      purpose: "Is the first point of contact for resolving basic, common technical problems reported by a company's employees. This matters because most daily technical problems are repetitive and simple to solve, and filtering them at a first level prevents overwhelming specialists with inquiries that don't require their level of expertise. Its purpose is to quickly resolve the simple and efficiently route the complex to whoever can solve it.",
      responsibilities: [
        "Handles requests and reports of basic technical problems by responding promptly and courteously, so employees feel their problem is being addressed from the first contact.",
        "Logs and classifies support tickets by documenting relevant information from the start, so if the case gets escalated, the next person doesn't have to start from scratch.",
        "Resolves common issues like resetting passwords or configuring email by following established procedures, aiming to close most requests without needing to escalate them.",
        "Guides users step by step through simple solutions by explaining clearly and without jargon, with the goal of the person being able to solve the problem themselves if it happens again.",
        "Escalates complex cases to higher support levels by recognizing when a problem exceeds their level of knowledge, so resolution isn't delayed by trying to solve something outside their scope.",
        "Tracks the status of open tickets by ensuring no request is forgotten, aiming to maintain employees' trust that their problems will be addressed."
      ] },
    skillIds: ["communication_skill", "problemsolving_skill", "adaptability_skill"] },
  { id: "systems_support_engineer", areaId: "itsupport", specialtyId: "spec_itops", level: "individual-contributor", reportsTo: "it_operations_manager",
    es: { title: "Ingeniero de Soporte de Sistemas",
      purpose: "Mantiene y da soporte a los sistemas internos de la empresa (servidores, aplicaciones internas, redes locales) para que funcionen sin interrupciones. Lo hace porque, además del soporte a empleados individuales, existen sistemas compartidos (correo, archivos, aplicaciones internas) cuya falla afecta a toda la organización a la vez, y requieren atención especializada. Su fin es que los sistemas internos compartidos estén disponibles de forma constante y confiable para toda la empresa.",
      responsibilities: [
        "Da mantenimiento a servidores y sistemas internos aplicando actualizaciones y revisiones periódicas, para prevenir fallas antes de que interrumpan el trabajo de toda la organización.",
        "Monitorea el funcionamiento de los sistemas internos detectando señales tempranas de degradación, buscando actuar antes de que un problema menor se convierta en una interrupción mayor.",
        "Resuelve incidentes relacionados con la infraestructura interna priorizando aquellos que afectan a más personas, con el fin de minimizar el impacto organizacional de cada falla.",
        "Aplica actualizaciones y parches de seguridad a los sistemas internos de forma planificada, buscando cerrar vulnerabilidades sin generar interrupciones inesperadas al aplicarlas.",
        "Documenta la configuración de los sistemas internos manteniendo esa información actualizada, con el objetivo de que cualquier cambio futuro se haga con conocimiento real del estado actual de los sistemas.",
        "Coordina con proveedores externos de tecnología cuando un problema requiere su intervención, buscando resolver incidentes que dependen de sistemas o soporte fuera del control directo de la empresa."
      ] },
    en: { title: "Systems Support Engineer",
      purpose: "Maintains and supports the company's internal systems (servers, internal applications, local networks) so they run without interruptions. This matters because beyond supporting individual employees, shared systems exist (email, files, internal applications) whose failure affects the whole organization at once, and they require specialized attention. Its purpose is for shared internal systems to be constantly, reliably available to the whole company.",
      responsibilities: [
        "Maintains servers and internal systems by applying updates and periodic reviews, to prevent failures before they disrupt the whole organization's work.",
        "Monitors the operation of internal systems by detecting early signs of degradation, aiming to act before a minor problem becomes a major disruption.",
        "Resolves incidents related to internal infrastructure by prioritizing those affecting the most people, in order to minimize each failure's organizational impact.",
        "Applies security updates and patches to internal systems on a planned schedule, aiming to close vulnerabilities without causing unexpected disruptions when applying them.",
        "Documents the configuration of internal systems by keeping that information up to date, with the goal of any future change being made with real knowledge of the systems' current state.",
        "Coordinates with external technology vendors when a problem requires their intervention, aiming to resolve incidents that depend on systems or support outside the company's direct control."
      ] },
    skillIds: ["linux", "monitoring", "vm", "problemsolving_skill"] },

  // ---------- PM ----------
  { id: "pmo_manager", areaId: "pm", specialtyId: "spec_pmo", level: "manager", reportsTo: "cto",
    es: { title: "Gerente de PMO (Oficina de Gestión de Proyectos)",
      purpose: "Estandariza y supervisa la forma en que se gestionan los proyectos y programas dentro de la organización, asegurando entregas exitosas. Lo hace porque, sin una función centralizada de gestión de proyectos, cada equipo termina planificando y reportando de forma distinta, dificultando tener una vista general confiable de todo el portafolio de proyectos. Su fin es que la organización pueda predecir con confianza si sus proyectos importantes se entregarán a tiempo, dentro de presupuesto y con la calidad esperada.",
      responsibilities: [
        "Define metodologías y estándares de gestión de proyectos adaptándolos al tipo de proyecto (ágil, tradicional), para que cada iniciativa use el enfoque más adecuado a su naturaleza.",
        "Supervisa el portafolio de proyectos de la organización identificando riesgos y dependencias entre ellos, con el fin de dar visibilidad temprana de problemas antes de que se vuelvan críticos.",
        "Gestiona y desarrolla al equipo de gestores de proyecto compartiendo buenas prácticas comunes, buscando consistencia y calidad en cómo se gestionan los distintos proyectos de la empresa.",
        "Da seguimiento a riesgos y presupuestos de los proyectos consolidando esa información a nivel de portafolio, con el objetivo de que la alta dirección tenga una vista clara del estado general.",
        "Reporta el estado de los proyectos a la alta dirección de forma honesta y con suficiente antelación, para que se puedan tomar decisiones correctivas antes de que un problema se vuelva irreversible.",
        "Promueve la mejora continua en la gestión de proyectos analizando lecciones aprendidas de proyectos anteriores, buscando que la organización mejore su capacidad de ejecución con el tiempo."
      ] },
    en: { title: "PMO Manager",
      purpose: "Standardizes and oversees how projects and programs are managed within the organization, ensuring successful delivery. This matters because without a centralized project management function, each team ends up planning and reporting differently, making it hard to get a reliable overview of the entire project portfolio. Its purpose is for the organization to confidently predict whether its important projects will be delivered on time, within budget and with the expected quality.",
      responsibilities: [
        "Defines project management methodologies and standards by adapting them to the project type (agile, traditional), so each initiative uses the approach best suited to its nature.",
        "Oversees the organization's project portfolio by identifying risks and dependencies between projects, in order to give early visibility into problems before they become critical.",
        "Manages and develops the team of project managers by sharing common best practices, aiming for consistency and quality in how the company's different projects are managed.",
        "Tracks project risks and budgets by consolidating that information at the portfolio level, with the goal of senior leadership having a clear view of the overall status.",
        "Reports project status to senior leadership honestly and with enough lead time, so corrective decisions can be made before a problem becomes irreversible.",
        "Promotes continuous improvement in project management by analyzing lessons learned from past projects, aiming for the organization to improve its execution capability over time."
      ] },
    skillIds: ["leadership_skill", "roadmap", "stakeholder", "kpi", "confluence", "communication_skill"] },
  { id: "program_manager", areaId: "pm", specialtyId: "spec_programmgmt", level: "individual-contributor", reportsTo: "pmo_manager",
    es: { title: "Program Manager (Gerente de Programa)",
      purpose: "Coordina múltiples proyectos relacionados entre sí que juntos buscan un objetivo estratégico más amplio. Lo hace porque cuando varios proyectos dependen unos de otros, gestionarlos de forma aislada genera conflictos de prioridad, recursos duplicados o entregas descoordinadas que ponen en riesgo el objetivo general. Su fin es que el conjunto de proyectos avance como un todo coherente hacia el resultado estratégico esperado, no como iniciativas desconectadas.",
      responsibilities: [
        "Coordina la interdependencia entre distintos proyectos de un programa identificando puntos críticos de conexión, para que un retraso en un proyecto no descarrile silenciosamente a los demás.",
        "Gestiona riesgos que afectan a varios proyectos a la vez evaluando su impacto en el programa completo, con el fin de priorizar mitigaciones según su efecto en el objetivo estratégico general.",
        "Asegura que los proyectos avancen alineados al objetivo estratégico revisando periódicamente su contribución real, buscando detectar y corregir desviaciones antes de que sean significativas.",
        "Comunica el avance del programa a los interesados clave de forma consolidada y clara, con el objetivo de que tengan una vista completa sin necesidad de seguir cada proyecto individualmente.",
        "Gestiona el presupuesto general del programa balanceando recursos entre los distintos proyectos que lo componen, buscando maximizar el impacto del programa completo.",
        "Resuelve conflictos de prioridades entre proyectos negociando con los responsables de cada uno, para mantener el enfoque en el objetivo estratégico por encima de intereses individuales de cada proyecto."
      ] },
    en: { title: "Program Manager",
      purpose: "Coordinates multiple related projects that together pursue a broader strategic objective. This matters because when several projects depend on each other, managing them in isolation creates priority conflicts, duplicated resources, or uncoordinated deliveries that put the overall objective at risk. Its purpose is for the set of projects to move forward as a coherent whole toward the expected strategic outcome, not as disconnected initiatives.",
      responsibilities: [
        "Coordinates interdependencies between different projects within a program by identifying critical connection points, so a delay in one project doesn't silently derail the others.",
        "Manages risks that affect several projects at once by evaluating their impact on the whole program, in order to prioritize mitigations based on their effect on the overall strategic objective.",
        "Ensures projects progress aligned with the strategic objective by periodically reviewing their real contribution, aiming to catch and correct deviations before they become significant.",
        "Communicates program progress to key stakeholders in a consolidated, clear way, with the goal of them having a complete view without needing to follow each project individually.",
        "Manages the program's overall budget by balancing resources across the different projects that make it up, aiming to maximize the whole program's impact.",
        "Resolves priority conflicts between projects by negotiating with each project's owners, to keep the focus on the strategic objective above each project's individual interests."
      ] },
    skillIds: ["stakeholder", "roadmap", "kpi", "confluence", "communication_skill", "negotiation_skill"] },
  { id: "project_manager_it", areaId: "pm", specialtyId: "spec_projectmgmt", level: "individual-contributor", reportsTo: "program_manager",
    es: { title: "Project Manager (IT)",
      purpose: "Planifica, coordina y da seguimiento a un proyecto de tecnología específico, asegurando que se entregue a tiempo, dentro del presupuesto y con la calidad esperada. Lo hace porque un proyecto de tecnología involucra a muchas personas y decisiones interdependientes, y sin alguien coordinando activamente, es fácil que las tareas se desalineen, se dupliquen esfuerzos o se pierdan plazos importantes. Su fin es que el resultado final del proyecto cumpla lo prometido, sin sorpresas de último momento para el negocio.",
      responsibilities: [
        "Define el plan, alcance y cronograma del proyecto identificando entregables claros desde el inicio, para que todos los involucrados compartan la misma expectativa de qué se va a entregar y cuándo.",
        "Coordina a los distintos equipos involucrados en el proyecto facilitando la comunicación entre ellos, buscando que el trabajo de cada equipo encaje sin fricciones con el de los demás.",
        "Da seguimiento al avance y resuelve bloqueos identificando obstáculos a tiempo, con el fin de que el proyecto no pierda impulso por problemas que se podrían haber resuelto antes.",
        "Gestiona riesgos y cambios de alcance evaluando su impacto en tiempo y presupuesto antes de aceptarlos, buscando que cada cambio se apruebe con conocimiento real de sus consecuencias.",
        "Comunica el estado del proyecto a los interesados de forma honesta, incluso cuando las noticias no son buenas, con el objetivo de mantener la confianza y permitir decisiones oportunas.",
        "Cierra el proyecto y documenta lecciones aprendidas capturando qué funcionó bien y qué no, para que futuros proyectos se beneficien de esa experiencia acumulada."
      ] },
    en: { title: "IT Project Manager",
      purpose: "Plans, coordinates and tracks a specific technology project, ensuring it's delivered on time, within budget and with the expected quality. This matters because a technology project involves many people and interdependent decisions, and without someone actively coordinating, tasks easily fall out of alignment, effort gets duplicated, or important deadlines get missed. Its purpose is for the project's final result to deliver on its promise, without last-minute surprises for the business.",
      responsibilities: [
        "Defines the project's plan, scope and timeline by identifying clear deliverables from the start, so everyone involved shares the same expectation of what will be delivered and when.",
        "Coordinates the different teams involved in the project by facilitating communication between them, aiming for each team's work to fit smoothly with the others'.",
        "Tracks progress and resolves blockers by identifying obstacles early, in order to prevent the project from losing momentum over problems that could have been solved sooner.",
        "Manages risks and scope changes by evaluating their impact on time and budget before accepting them, aiming for every change to be approved with real knowledge of its consequences.",
        "Communicates project status to stakeholders honestly, even when the news isn't good, with the goal of maintaining trust and enabling timely decisions.",
        "Closes the project and documents lessons learned by capturing what worked well and what didn't, so future projects benefit from that accumulated experience."
      ] },
    skillIds: ["jira", "stakeholder", "waterfall", "agile", "timemanagement_skill", "communication_skill"] },
  { id: "scrum_master", areaId: "pm", specialtyId: "spec_agilecoach", level: "individual-contributor", reportsTo: "pmo_manager",
    es: { title: "Scrum Master",
      purpose: "Facilita que un equipo ágil trabaje de forma efectiva bajo el marco Scrum, eliminando obstáculos y protegiendo al equipo de distracciones. Lo hace porque, incluso con buenas intenciones, los equipos ágiles pueden perder disciplina en su proceso o verse constantemente interrumpidos por prioridades externas cambiantes, y alguien debe proteger activamente ese enfoque. Su fin es que el equipo mantenga un ritmo sostenible de entrega, mejorando continuamente su forma de trabajar.",
      responsibilities: [
        "Facilita las ceremonias de Scrum (planning, daily, review, retro) manteniéndolas enfocadas y útiles, para que esas reuniones aporten valor real y no se conviertan en un trámite vacío.",
        "Identifica y elimina obstáculos que frenan al equipo actuando rápido cuando surge un bloqueo, con el fin de que el equipo pueda mantener su ritmo de trabajo sin interrupciones evitables.",
        "Protege al equipo de interrupciones y cambios de prioridad constantes negociando con quienes las solicitan, buscando que el equipo pueda concentrarse en completar lo comprometido en el sprint actual.",
        "Fomenta la mejora continua del equipo facilitando retrospectivas honestas y accionables, con el objetivo de que el equipo identifique y resuelva sus propios problemas de proceso con el tiempo.",
        "Ayuda al Product Owner a mantener el backlog claro asegurando que las historias estén bien definidas antes del sprint, buscando evitar ambigüedad que frene al equipo durante la ejecución.",
        "Mide y comunica métricas del proceso ágil del equipo (velocidad, cumplimiento de sprints) para dar visibilidad objetiva de cómo está funcionando el proceso del equipo."
      ] },
    en: { title: "Scrum Master",
      purpose: "Facilitates an agile team's effective work under the Scrum framework, removing obstacles and shielding the team from distractions. This matters because even with good intentions, agile teams can lose discipline in their process or face constant interruptions from shifting external priorities, and someone must actively protect that focus. Its purpose is for the team to maintain a sustainable delivery pace, continuously improving how it works.",
      responsibilities: [
        "Facilitates Scrum ceremonies (planning, daily, review, retro) by keeping them focused and useful, so those meetings add real value instead of becoming an empty formality.",
        "Identifies and removes obstacles that slow the team down by acting quickly when a blocker arises, in order to let the team maintain its work pace without avoidable interruptions.",
        "Shields the team from constant interruptions and priority changes by negotiating with whoever requests them, aiming for the team to focus on completing what was committed in the current sprint.",
        "Fosters continuous improvement within the team by facilitating honest, actionable retrospectives, with the goal of the team identifying and solving its own process problems over time.",
        "Helps the Product Owner keep the backlog clear by ensuring stories are well defined before the sprint, aiming to avoid ambiguity that slows the team down during execution.",
        "Measures and communicates the team's agile process metrics (velocity, sprint completion) to give objective visibility into how the team's process is working."
      ] },
    skillIds: ["scrum", "sprint", "kanban", "communication_skill", "teamwork_skill"] },
  { id: "agile_coach", areaId: "pm", specialtyId: "spec_agilecoach", level: "individual-contributor", reportsTo: "pmo_manager",
    es: { title: "Agile Coach",
      purpose: "Ayuda a varios equipos y a la organización en general a adoptar y mejorar sus prácticas ágiles de trabajo, más allá de un solo equipo. Lo hace porque la agilidad real requiere cambios que van más allá de un equipo individual: procesos organizacionales, cultura de liderazgo y estructura entre equipos, algo que un Scrum Master enfocado en un solo equipo no puede abordar por sí solo. Su fin es que la agilidad se convierta en una capacidad real de la organización, no solo un conjunto de rituales aislados en algunos equipos.",
      responsibilities: [
        "Capacita a equipos y líderes en principios y prácticas ágiles adaptando el enfoque a la madurez de cada grupo, para que la adopción sea genuina y no una imitación superficial de rituales.",
        "Diagnostica problemas organizacionales que frenan la agilidad identificando barreras estructurales o culturales, con el fin de resolver las causas de fondo, no solo síntomas superficiales en un equipo.",
        "Acompaña a Scrum Masters y Product Owners en su desarrollo compartiendo experiencia y retroalimentación, buscando fortalecer esos roles clave dentro de cada equipo ágil.",
        "Promueve la adopción de marcos como SAFe cuando aplica, evaluando si la escala de la organización realmente lo justifica, para evitar burocracia innecesaria en organizaciones más pequeñas.",
        "Mide la madurez ágil de los equipos usando criterios objetivos y consistentes, con el objetivo de dar seguimiento real al progreso de la transformación ágil en toda la organización.",
        "Impulsa el cambio cultural hacia la mejora continua trabajando también con líderes no técnicos, buscando que la agilidad sea apoyada desde arriba y no solo impuesta a los equipos de ejecución."
      ] },
    en: { title: "Agile Coach",
      purpose: "Helps multiple teams and the organization as a whole adopt and improve their agile working practices, beyond a single team. This matters because real agility requires changes that go beyond an individual team: organizational processes, leadership culture and structure between teams, something a Scrum Master focused on one team can't address alone. Its purpose is for agility to become a real organizational capability, not just a set of isolated rituals in a few teams.",
      responsibilities: [
        "Trains teams and leaders on agile principles and practices by adapting the approach to each group's maturity, so adoption is genuine and not a superficial imitation of rituals.",
        "Diagnoses organizational issues that hinder agility by identifying structural or cultural barriers, in order to address root causes, not just surface symptoms within one team.",
        "Supports Scrum Masters and Product Owners in their development by sharing experience and feedback, aiming to strengthen those key roles within each agile team.",
        "Promotes the adoption of frameworks like SAFe when applicable, by assessing whether the organization's scale truly justifies it, to avoid unnecessary bureaucracy in smaller organizations.",
        "Measures teams' agile maturity using objective, consistent criteria, with the goal of genuinely tracking the progress of the agile transformation across the organization.",
        "Drives cultural change toward continuous improvement by also working with non-technical leaders, aiming for agility to be supported from the top, not just imposed on execution teams."
      ] },
    skillIds: ["agile", "safe", "mentoring_skill", "leadership_skill", "communication_skill"] }
]);
window.ROLES = ROLES;
