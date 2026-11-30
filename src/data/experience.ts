export interface ExperienceItem {
  institution: string
  position: string
  position_en: string
  tasks: string[]
  tasks_en: string[]
  period: string
  period_en: string
  logo: string
}

export const experiencenData: ExperienceItem[] = [
  {
    institution: "Ficohsa",
    position: "Ingeniero de Datos",
    position_en: "Data Engineer",
    tasks: [
      "Desarrollé y optimicé procesos ETL con Oracle Data Integrator (ODI) para integrar, transformar y consolidar información de múltiples fuentes en el Data Warehouse, facilitando su disponibilidad para procesos analíticos y reportes corporativos.",
      "Automaticé el procesamiento de insumos operativos mediante Azure Synapse, desarrollando flujos para recibir archivos Excel enviados por usuarios, validar su información y cargarla automáticamente en SQL Server, reduciendo la intervención manual en el proceso.",
      "Desarrollé procedimientos almacenados y SQL Server Agent Jobs para automatizar procesos operativos y de procesamiento de datos, estableciendo ejecuciones programadas y facilitando la ejecución recurrente de tareas.",
      "Implementé pipelines en Microsoft Fabric para automatizar la actualización de modelos semánticos, facilitando la disponibilidad de información actualizada para los reportes y soluciones de Business Intelligence.",
      "Diseñé y desarrollé reportes de Business Intelligence en SAP BusinessObjects (SAP BO), transformando requerimientos de las áreas de negocio en soluciones de información orientadas al análisis y la toma de decisiones.",
      "Colaboré con equipos técnicos y áreas de negocio de diferentes países, participando en el análisis de requerimientos y desarrollo de soluciones de datos adaptadas a las necesidades de cada área.",
    ],
    tasks_en: [
      "Developed and optimized ETL processes using Oracle Data Integrator (ODI) to integrate, transform, and consolidate information from multiple sources into the Data Warehouse, improving data availability for analytical processes and corporate reporting.",
      "Automated operational data processing using Azure Synapse, developing workflows to receive Excel files submitted by users, validate their contents, and automatically load the information into SQL Server, reducing manual intervention.",
      "Developed stored procedures and SQL Server Agent Jobs to automate operational and data processing workflows, establishing scheduled executions and streamlining recurring tasks.",
      "Implemented pipelines in Microsoft Fabric to automate semantic model refreshes, improving data availability for Business Intelligence reports and solutions.",
      "Designed and developed Business Intelligence reports using SAP BusinessObjects (SAP BO), translating business requirements into information solutions for analysis and decision-making.",
      "Collaborated with technical teams and business areas across different countries, participating in requirements analysis and developing data solutions tailored to each area's needs.",
    ],
    period: "Mar 2026 – Actualidad",
    period_en: "Mar 2026 – Present",
    logo: "/experience/FICOHSA.webp",
  },

  {
    institution: "Ingeniería Digital",
    position: "Analista de aseguramiento de la calidad",
    position_en: "Quality Assurance Analyst",
    tasks: [
      "Diseñé y desarrollé pruebas automatizadas E2E con Playwright para validar funcionalidades y flujos críticos, cubriendo escenarios positivos, negativos y de regresión.",
      "Automaticé tareas operativas del área mediante n8n, implementando flujos para consultar y localizar tareas pendientes, reduciendo actividades repetitivas y facilitando el seguimiento del trabajo.",
      "Desarrollé un flujo de testing asistido por un Browser Agent, automatizando la navegación e interacción con aplicaciones web para ejecutar tareas de validación y reducir la intervención manual en las pruebas.",
      "Ejecuté pruebas funcionales de caja negra y caja blanca, pruebas de estrés y regresión, evaluando el comportamiento, la estabilidad y la calidad de las aplicaciones.",
      "Realicé pruebas de APIs REST con Postman, validando endpoints, códigos de respuesta, comportamiento de servicios e integridad de los datos.",
      "Colaboré en proyectos de diferentes países, identificando defectos, analizando requerimientos y proponiendo soluciones junto con los equipos de desarrollo para asegurar la calidad de las entregas.",
    ],
    tasks_en: [
      "Designed and developed automated E2E tests using Playwright to validate critical functionalities and workflows, covering positive, negative, and regression scenarios.",
      "Automated operational tasks using n8n, implementing workflows to retrieve and identify pending tasks, reducing repetitive activities and improving work tracking.",
      "Developed a Browser Agent-assisted testing workflow, automating browser navigation and interaction with web applications to execute validation tasks and reduce manual testing efforts.",
      "Performed black-box and white-box functional testing, stress testing, and regression testing to evaluate application behavior, stability, and quality.",
      "Conducted REST API testing using Postman, validating endpoints, response codes, service behavior, and data integrity.",
      "Collaborated on projects across different countries, identifying defects, analyzing requirements, and proposing solutions alongside development teams to ensure delivery quality.",
    ],

    period: "Jul 2025 – Mar 2026",
    period_en: "Jul 2025 – Mar 2026",
    logo: "/experience/INGENIERIA_DIGITAL.webp",
  },

  {
    institution: "Red Medicatel",
    position: "Desarrollador Full Stack",
    position_en: "Full Stack Developer",
    tasks: [
      "Integré la pasarela de pagos Pixel Pay en la aplicación, implementando la comunicación con servicios externos y mecanismos para gestionar transacciones de forma segura.",
      "Desarrollé funcionalidades full-stack para la gestión de pólizas médicas, implementando componentes de interfaz, lógica de negocio y operaciones de backend para cubrir los requerimientos funcionales de la aplicación.",
      "Diagnostiqué y resolví incidencias críticas en frontend y backend, identificando problemas en la lógica de aplicación y corrigiendo defectos que afectaban el funcionamiento de los módulos.",
      "Optimicé y refactoricé consultas SQL para mejorar el procesamiento de información, simplificar la lógica existente y reducir deuda técnica en la aplicación.",
    ],
    tasks_en: [
      "Integrated the Pixel Pay payment gateway into the application, implementing external service communication and mechanisms for secure transaction handling.",
      "Developed full-stack features for medical insurance policy management, implementing user interface components, business logic, and backend operations to meet application requirements.",
      "Diagnosed and resolved critical frontend and backend issues, identifying application logic problems and fixing defects affecting module functionality.",
      "Optimized and refactored SQL queries to improve data processing, simplify existing logic, and reduce technical debt within the application.",
    ],

    period: "Jul 2025 – Nov 2025",
    period_en: "Jul 2025 – Nov 2025",
    logo: "/experience/MEDICATEL.webp",
  },

  {
    institution: "GuabaBIT",
    position: "Desarrollador Junior",
    position_en: "Junior Developer",
    tasks: [
      "Desarrollé una aplicación móvil multiplataforma con React Native para Android e iOS, participando en la implementación de funcionalidades y construcción de la solución.",
      "Diseñé prototipos e interfaces en Figma y desarrollé componentes frontend, conectándolos con servicios y funcionalidades del backend para construir una experiencia de usuario integrada.",
      "Participé en el desarrollo full-stack de la aplicación, colaborando en la implementación de funcionalidades frontend y backend bajo metodología Scrum, desde el diseño inicial hasta su desarrollo.",
    ],
    tasks_en: [
      "Developed a cross-platform mobile application using React Native for Android and iOS, contributing to feature implementation and overall solution development.",
      "Designed prototypes and user interfaces in Figma and developed frontend components, integrating them with backend services and functionality to build a cohesive user experience.",
      "Contributed to the application's full-stack development, working on frontend and backend functionality within a Scrum-based workflow, from initial design through implementation.",
    ],
    period: "Ene 2025 – May 2025",
    period_en: "Jan 2025 – May 2025",
    logo: "/experience/GUABABIT.webp",
  },
]
