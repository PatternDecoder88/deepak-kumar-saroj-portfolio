export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  shortLabel: string;
  accent: string;
  summary: string;
  skills: string[];
  relatedProjectIds: string[];
}

export interface ArchitectureStep {
  id: string;
  label: string;
  sublabel: string;
  detail: string;
  protocol?: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  shortName: string;
  category: string;
  filterGroup: "fleet" | "ai" | "mobile-crm" | "edtech" | "iot";
  status: string;
  role: string;
  overview: string;
  problem: string;
  approach: string;
  challenges: string[];
  whatIDeveloped: string[];
  outcome: string;
  technologies: string[];
  architectureLabel: string;
  architectureNote: string;
  architectureSteps: ArchitectureStep[];
  visualTheme: "fleet" | "ai" | "crm" | "school" | "iot" | "map";
  githubUrl?: string;
  highlights: { label: string; value: string }[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  location?: string;
  role: string;
  period: string;
  current?: boolean;
  initiatives: {
    title: string;
    description: string;
    tags: string[];
  }[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  status: string;
  highlight?: boolean;
}

export const PROFILE = {
  name: "Deepak Kumar Saroj",
  initials: "DS",
  title: "Applied AI & Software Systems Engineer",
  positioning:
    "Applied AI & Software Systems Engineer — Mobile, Backend, Agentic AI & IoT",
  supportingIdentity:
    "Mobile Applications | Backend Engineering | Agentic AI | IoT | Real-Time Systems",
  headline: "Engineering intelligence. Connecting the real world.",
  supportingMessage:
    "I build intelligent software systems across AI, mobile, backend infrastructure and IoT.",
  supportingParagraph:
    "Hands-on experience across native Android (Java), cross-platform React Native (Expo), and Python backend services (FastAPI, Flask)—delivering real-time GPS fleet platforms, MQTT and TCP/IP data pipelines, BLE and UART hardware tools, enterprise POS apps, and LLM tool-calling assistants.",
  email: "deepaksaroj8850@gmail.com",
  phone: "+91 6388264619",
  phoneHref: "tel:+916388264619",
  linkedin: "https://linkedin.com/in/deepak-saroj-49bb5b220",
  github: "https://github.com/PatternDecoder88",
  resumePath: "/Deepak_Kumar_Saroj_Resume.pdf",
  portraitPath: "/images/deepak-portrait.jpg",
  location: "India",
  languages: [
    { name: "English", level: "Professional" },
    { name: "Hindi", level: "Native" },
  ],
};

export const SYSTEM_NODES = [
  {
    id: "mobile",
    label: "Mobile Applications",
    short: "Mobile",
    stack: "Android (Java) · React Native (Expo)",
    protocols: ["Android SDK", "TypeScript", "BLE", "GPS"],
    description:
      "Native Java and cross-platform Expo applications engineered for fleet operations, healthcare field sales, POS billing, and school management.",
    projects: ["siwi-gps", "medix", "school-suite", "attendance-pro"],
  },
  {
    id: "backend",
    label: "Backend Engineering",
    short: "Backend",
    stack: "Python (FastAPI, Flask) · Node.js · MongoDB · SQL",
    protocols: ["REST APIs", "MQTT", "TCP/IP", "Socket.IO"],
    description:
      "Telemetry ingestion pipelines, API services, JWT auth, real-time synchronization, and PDF/Excel operational reporting.",
    projects: ["siwi-gps", "siwi-ai", "medix", "school-suite"],
  },
  {
    id: "iot",
    label: "IoT & Hardware",
    short: "IoT",
    stack: "BLE · UART · GPS Trackers · QR Pairing",
    protocols: ["BLE GATT", "UART Serial", "QR ID", "Sensors"],
    description:
      "Android hardware utilities for BLE discovery, QR device identification, UART serial configuration, sensor tuning, and BLE ID attendance.",
    projects: ["siwi-gps", "ble-configurator", "school-suite"],
  },
  {
    id: "ai",
    label: "Applied AI",
    short: "Applied AI",
    stack: "LLM Integration · AI Agents · Tool Calling",
    protocols: ["Tool Calling", "FastAPI", "MongoDB"],
    description:
      "Conversational AI backends using structured LLM tool-calling workflows connected to live GPS tracking services and MongoDB.",
    projects: ["siwi-ai", "medix"],
  },
];

export const ABOUT_NARRATIVE = [
  "My engineering work started close to physical operations—building native Android applications in Java for parking gate automation, coal-mining seal inspections, restaurant POS billing, and barcode-verified factory attendance. Shipping software for field operators quickly showed me that dependability under real-world conditions matters far more than surface polish alone.",
  "As those applications needed live vehicle telemetry, sensor configuration, and multi-device synchronization, my role expanded across the full systems stack. Today at SIWI, I build across Android, Python backend services (FastAPI and Flask), MongoDB, MQTT and TCP/IP telemetry pipelines, BLE and UART hardware interfaces, and LLM tool-calling assistants.",
  "Alongside native Android and backend services, I build cross-platform React Native (Expo) applications and real-time web monitoring dashboards with React.js, Node.js, Socket.IO, and React Leaflet. Across every layer, my focus stays consistent: clear architecture, trustworthy data flow, and software built for real operational teams.",
];

export const CAREER_MILESTONES = [
  {
    period: "Jan 2025 – Aug 2025",
    company: "ATM Infotech",
    location: "Kandivali, Mumbai",
    role: "Android Application Developer",
    focus: "Native Android POS, thermal printing, C# REST APIs, coal-mining seal verification, ZXing barcode & iText PDF reporting, GPS-geofenced attendance.",
  },
  {
    period: "Aug 2025 – Present",
    company: "SIWI",
    location: "Current Role",
    role: "Software Developer — Android, Backend & IoT Systems",
    focus: "Enterprise GPS tracking (MQTT/TCP/FastAPI/MongoDB), AI Fleet Assistant (LLM tool calling), School Management Suite & Bus Tracking Web App, BLE/UART hardware utilities.",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    code: "A",
    title: "Programming",
    shortLabel: "Programming",
    accent: "#0D7377",
    summary:
      "Core languages used across native Android apps, Python backend services, TypeScript cross-platform apps, and SQL data workflows.",
    skills: ["Java", "Python", "JavaScript", "TypeScript", "C", "C++", "SQL"],
    relatedProjectIds: ["siwi-gps", "siwi-ai", "medix", "attendance-pro"],
  },
  {
    id: "mobile",
    code: "B",
    title: "Mobile Development",
    shortLabel: "Mobile",
    accent: "#1D5B9B",
    summary:
      "Native Android engineering in Java/XML and cross-platform TypeScript apps in React Native (Expo), integrated directly with BLE and GPS hardware.",
    skills: [
      "Android SDK",
      "Android Studio",
      "Java/XML",
      "React Native",
      "Expo",
      "BLE & GPS Integration",
    ],
    relatedProjectIds: [
      "siwi-gps",
      "medix",
      "school-suite",
      "ble-configurator",
      "attendance-pro",
    ],
  },
  {
    id: "backend",
    code: "C",
    title: "Backend Engineering",
    shortLabel: "Backend",
    accent: "#0D7377",
    summary:
      "REST APIs, multi-protocol telemetry processing, JWT authentication, and AI tool-calling backends in Python, Node.js, and C# API integrations.",
    skills: [
      "Python",
      "FastAPI",
      "Flask",
      "Node.js",
      "REST APIs",
      "C# API Integrations",
    ],
    relatedProjectIds: ["siwi-gps", "siwi-ai", "medix", "school-suite"],
  },
  {
    id: "databases",
    code: "D",
    title: "Databases",
    shortLabel: "Databases",
    accent: "#2B5B84",
    summary:
      "Document and relational databases supporting real-time GPS telemetry, CRM records, POS billing, and local offline mobile storage.",
    skills: ["MongoDB", "MySQL", "SQLite", "SQL"],
    relatedProjectIds: [
      "siwi-gps",
      "siwi-ai",
      "medix",
      "school-suite",
      "attendance-pro",
    ],
  },
  {
    id: "realtime",
    code: "E",
    title: "Real-Time Systems",
    shortLabel: "Real-Time",
    accent: "#0D7377",
    summary:
      "Streaming telemetry and bidirectional synchronization pipelines powering live vehicle maps, school bus monitoring, and operational alerts.",
    skills: ["MQTT", "TCP/IP", "Socket.IO", "Real-Time Synchronization"],
    relatedProjectIds: ["siwi-gps", "school-suite"],
  },
  {
    id: "iot",
    code: "F",
    title: "IoT & Hardware",
    shortLabel: "IoT & Hardware",
    accent: "#1D5B9B",
    summary:
      "Field hardware communication across GPS trackers, Bluetooth Low Energy peripherals, UART serial interfaces, external sensors, and QR pairing.",
    skills: [
      "BLE",
      "UART",
      "GPS Trackers",
      "Sensor Integration",
      "QR Device Identification",
    ],
    relatedProjectIds: ["siwi-gps", "ble-configurator", "school-suite"],
  },
  {
    id: "ai",
    code: "G",
    title: "Applied AI",
    shortLabel: "Applied AI",
    accent: "#0D7377",
    summary:
      "Practical LLM backends using structured tool calling to query live fleet databases and power embedded CRM assistant modules.",
    skills: [
      "LLM Integration",
      "AI Agents",
      "Tool Calling",
      "AI Backend Integration",
    ],
    relatedProjectIds: ["siwi-ai", "medix"],
  },
  {
    id: "web",
    code: "H",
    title: "Web Development",
    shortLabel: "Web",
    accent: "#2B5B84",
    summary:
      "Responsive web dashboards for real-time bus monitoring alongside standards-based HTML5, CSS3, and WordPress development.",
    skills: ["React.js", "JavaScript", "HTML5", "CSS3", "WordPress"],
    relatedProjectIds: ["school-suite"],
  },
  {
    id: "maps",
    code: "I",
    title: "Maps & Geospatial",
    shortLabel: "Geospatial",
    accent: "#1D5B9B",
    summary:
      "Open-source and mobile mapping stacks for route visualization, geocoding, geofence boundaries, and off-route monitoring.",
    skills: [
      "OpenStreetMap",
      "OSMDroid",
      "OpenRouteService",
      "Nominatim",
      "React Leaflet",
      "React Native Maps",
      "Geofencing",
      "Route Monitoring",
    ],
    relatedProjectIds: ["siwi-gps", "medix", "school-suite", "attendance-pro"],
  },
  {
    id: "tools",
    code: "J",
    title: "Development Tools",
    shortLabel: "Dev Tools",
    accent: "#2B5B84",
    summary:
      "Everyday version control, API verification, database inspection, and Linux/Android development workflows.",
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "MongoDB Compass",
      "Linux/Ubuntu",
      "Android Studio",
      "VS Code",
    ],
    relatedProjectIds: [
      "siwi-gps",
      "siwi-ai",
      "medix",
      "school-suite",
      "ble-configurator",
      "attendance-pro",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "siwi-ai",
    number: "01",
    name: "SIWI AI Fleet Intelligence Assistant",
    shortName: "SIWI AI Fleet Assistant",
    category: "Applied AI / Backend Engineering",
    filterGroup: "ai",
    status: "Internal Enterprise Backend · SIWI",
    role: "Backend & Applied AI Developer",
    overview:
      "A dedicated Python and FastAPI conversational AI backend using LLM tool-calling workflows to retrieve live vehicle status, trip summaries, and fleet records from MongoDB and GPS services.",
    problem:
      "Operations staff needed fast answers about vehicle status and trip history in plain language instead of manually filtering multiple tracking screens.",
    approach:
      "Architected an isolated FastAPI service where the LLM never guesses operational state—instead, it selects registered Python tool handlers that query MongoDB and existing GPS tracking services directly.",
    challenges: [
      "Ensuring natural-language fleet queries map reliably to deterministic backend database and GPS service calls.",
      "Keeping the conversational AI service cleanly decoupled from core GPS ingestion while sharing live operational data.",
    ],
    whatIDeveloped: [
      "Built a separate Python and FastAPI conversational AI backend connected to MongoDB and existing GPS tracking services.",
      "Implemented structured LLM tool-calling workflows to handle vehicle-status queries, trip summaries, and fleet lookups.",
      "Formatted retrieved operational records into structured, grounded natural-language responses.",
    ],
    outcome:
      "Existing Production Scope: Internal FastAPI + MongoDB + LLM tool-calling backend at SIWI answering live vehicle-status and trip-history queries. Proposed Architectural Evolution: Adding RAG grounding over fleet SOPs, an MCP tool server layer, and structured evaluation tracing.",
    technologies: [
      "Python",
      "FastAPI",
      "MongoDB",
      "LLM Integration",
      "Tool Calling",
      "REST APIs",
    ],
    architectureLabel: "LLM Tool-Calling Pipeline",
    architectureNote:
      "Conceptual architectural walkthrough of the backend pipeline. Internal enterprise service—not a public live endpoint.",
    architectureSteps: [
      {
        id: "question",
        label: "User Question",
        sublabel: "Natural language",
        protocol: "REST API",
        detail:
          "Operator asks a fleet question such as current vehicle status or recent trip history.",
      },
      {
        id: "llm",
        label: "LLM Orchestration",
        sublabel: "Intent parsing",
        protocol: "LLM Integration",
        detail:
          "Interprets intent and extracts structured parameters like vehicle identifier or time window.",
      },
      {
        id: "tool",
        label: "Tool Selection",
        sublabel: "Function schema",
        protocol: "Tool Calling",
        detail:
          "Chooses the matching read-only backend tool rather than fabricating operational facts.",
      },
      {
        id: "handlers",
        label: "Backend Handlers",
        sublabel: "FastAPI execution",
        protocol: "Python · FastAPI",
        detail:
          "Validates parameters and runs structured queries against fleet services and MongoDB.",
      },
      {
        id: "data",
        label: "Fleet / GPS Data",
        sublabel: "Live telemetry",
        protocol: "MongoDB · GPS APIs",
        detail:
          "Returns live vehicle telemetry, trip summaries, and operational status records.",
      },
      {
        id: "reply",
        label: "Structured Response",
        sublabel: "Grounded answer",
        protocol: "JSON / Text",
        detail:
          "Synthesizes a concise, factual operational answer directly from the retrieved records.",
      },
    ],
    visualTheme: "ai",
    highlights: [
      { label: "Architecture", value: "LLM Tool Calling" },
      { label: "Service", value: "Python · FastAPI" },
      { label: "Grounding", value: "MongoDB + GPS APIs" },
    ],
  },
  {
    id: "siwi-gps",
    number: "02",
    name: "SIWI Enterprise GPS Tracking Platform",
    shortName: "SIWI GPS Platform",
    category: "Enterprise Fleet Management / Android / Backend / IoT",
    filterGroup: "fleet",
    status: "Enterprise Production System · SIWI",
    role: "Android, Backend & IoT Software Developer",
    overview:
      "Real-time vehicle tracking platform uniting multi-protocol GPS tracker ingestion, Python/FastAPI backend services, MongoDB persistence, and native Android fleet apps.",
    problem:
      "Fleet teams deploying multiple GPS tracker models needed a single real-time system to ingest varied hardware protocols, visualize live positions and sensors, enforce device access control, and generate structured reports.",
    approach:
      "Separated multi-protocol telemetry ingestion (MQTT and TCP/IP) from RESTful operational APIs in Python/FastAPI backed by MongoDB, feeding native Java Android apps built for live monitoring, route playback, and geofencing.",
    challenges: [
      "Normalizing telemetry packets from multiple GPS tracker protocols into a consistent MongoDB schema.",
      "Keeping live vehicle positions, sensor updates, and geofence boundary alerts responsive on native Android devices.",
      "Generating structured operational PDF and Excel exports directly from historical trip and sensor records.",
    ],
    whatIDeveloped: [
      "Built native Android applications (Java, Android SDK) for live vehicle tracking, historical route playback, geofencing alerts, and sensor monitoring.",
      "Developed Python and FastAPI backend services using MongoDB, MQTT, and TCP/IP to process multi-protocol GPS tracker data.",
      "Implemented device access control workflows and automated PDF and Excel report generation.",
    ],
    outcome:
      "Delivered as an active enterprise fleet-management platform at SIWI connecting field GPS hardware with real-time mobile visibility and reporting.",
    technologies: [
      "Java",
      "Android SDK",
      "Python",
      "FastAPI",
      "MongoDB",
      "MQTT",
      "TCP/IP",
      "REST APIs",
    ],
    architectureLabel: "Telemetry Ingestion & Fleet Monitoring Flow",
    architectureNote:
      "Conceptual architecture diagram illustrating the real data flow. Proprietary enterprise platform—no public live demo.",
    architectureSteps: [
      {
        id: "tracker",
        label: "GPS Tracker",
        sublabel: "Multi-protocol hardware",
        protocol: "TCP/IP · MQTT",
        detail:
          "Vehicle trackers and external sensors emit live coordinate, ignition, and sensor telemetry frames.",
      },
      {
        id: "ingest",
        label: "Telemetry Ingestion",
        sublabel: "Protocol normalization",
        protocol: "Python Workers",
        detail:
          "Decodes multi-protocol packets and standardizes telemetry payloads for downstream processing.",
      },
      {
        id: "backend",
        label: "Backend Processing",
        sublabel: "FastAPI · Access control",
        protocol: "FastAPI · REST",
        detail:
          "Evaluates geofences, enforces device access control, and exposes APIs for live data and PDF/Excel exports.",
      },
      {
        id: "mongodb",
        label: "MongoDB",
        sublabel: "Live & historical store",
        protocol: "MongoDB",
        detail:
          "Stores latest vehicle states, historical route trails, geofence configurations, and sensor logs.",
      },
      {
        id: "android",
        label: "Android Fleet App",
        sublabel: "Java · Android SDK",
        protocol: "Live Map UI",
        detail:
          "Renders live positions, historical route playback, geofence alerts, sensor status, and downloadable reports.",
      },
    ],
    visualTheme: "fleet",
    highlights: [
      { label: "Ingestion", value: "MQTT & TCP/IP" },
      { label: "Core Stack", value: "Android · FastAPI · MongoDB" },
      { label: "Exports", value: "PDF & Excel Reports" },
    ],
  },
  {
    id: "medix",
    number: "03",
    name: "MEDIX",
    shortName: "MEDIX",
    category: "Healthcare CRM / Field Sales / Mobile Engineering",
    filterGroup: "mobile-crm",
    status: "Open Source Repository · GitHub",
    role: "Full-Stack Mobile & Backend Developer",
    overview:
      "A 16-screen cross-platform healthcare field-sales CRM built with React Native (Expo), TypeScript, and Zustand, backed by Python/Flask, MongoDB, JWT auth, SheetJS bulk geocoding, and eight AI assistant modules.",
    problem:
      "Healthcare field-sales representatives needed one mobile workflow unifying GPS-tagged enquiries, call duration tracking, WhatsApp follow-ups, quotations, bulk Excel territory imports, and AI assistance.",
    approach:
      "Built a modular 16-screen Expo TypeScript mobile client with Zustand state management and React Native Maps, paired with a JWT-secured Python/Flask + MongoDB backend supporting SheetJS Excel geocoding and eight AI modules.",
    challenges: [
      "Coordinating 16 interconnected CRM screens with predictable client state in TypeScript and Zustand.",
      "Handling bulk Excel uploads with SheetJS and geocoding territory entries cleanly for map-based field sales.",
      "Integrating automated call-duration tracking, WhatsApp templates, and eight distinct AI assistant modules into one mobile experience.",
    ],
    whatIDeveloped: [
      "Developed a 16-screen React Native (Expo) + TypeScript mobile CRM with Zustand state management and React Native Maps.",
      "Built the Python/Flask + MongoDB backend with email OTP registration, JWT authentication, quotations, and order management.",
      "Implemented GPS-tagged sales enquiries, automated phone-call duration tracking, WhatsApp templates, SheetJS bulk Excel geocoding imports, and eight AI assistant modules.",
    ],
    outcome:
      "Published as an open-source mobile + backend healthcare CRM repository on GitHub.",
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "Zustand",
      "Python",
      "Flask",
      "MongoDB",
      "JWT",
      "SheetJS",
      "React Native Maps",
    ],
    architectureLabel: "Mobile CRM & Flask Backend Modules",
    architectureNote:
      "Conceptual module wireframe and architecture visual—not fabricated production screenshots. Source code available on GitHub.",
    architectureSteps: [
      {
        id: "screens",
        label: "16-Screen Mobile App",
        sublabel: "Expo · TS · Zustand",
        protocol: "Email OTP · JWT",
        detail:
          "Email OTP onboarding, territory map views via React Native Maps, and GPS-tagged sales enquiries.",
      },
      {
        id: "outreach",
        label: "Field Sales Tools",
        sublabel: "Calls · WhatsApp · Orders",
        protocol: "Mobile Workflows",
        detail:
          "Automated phone-call duration tracking, reusable WhatsApp templates, and quotation & order management.",
      },
      {
        id: "flask",
        label: "Flask API & Geocoding",
        sublabel: "Python · MongoDB · SheetJS",
        protocol: "REST + Bulk Excel",
        detail:
          "JWT-protected Flask REST endpoints with SheetJS bulk Excel geocoding imports stored in MongoDB.",
      },
      {
        id: "ai-modules",
        label: "8 AI Assistant Modules",
        sublabel: "Embedded CRM AI",
        protocol: "Applied AI",
        detail:
          "Eight specialized AI assistant modules integrated into the CRM workflow to support sales representatives.",
      },
    ],
    visualTheme: "crm",
    githubUrl: "https://github.com/PatternDecoder88/Medix_Expo",
    highlights: [
      { label: "Mobile UI", value: "16 Screens (Expo + TS)" },
      { label: "AI Scope", value: "8 Assistant Modules" },
      { label: "Imports", value: "SheetJS Bulk Geocoding" },
    ],
  },
  {
    id: "school-suite",
    number: "04",
    name: "School Management Application Suite & Bus Tracking Web",
    shortName: "School Suite & Bus Web",
    category: "Education Technology / Mobile & Web",
    filterGroup: "edtech",
    status: "Production Platform · SIWI",
    role: "Android & Full-Stack Web Developer",
    overview:
      "Parent, Teacher, and Administrator native Android applications with BLE student ID card attendance, paired with a React.js, Node.js, Socket.IO, and React Leaflet live bus tracking web app.",
    problem:
      "Schools needed unified digital workflows connecting teachers, administrators, and parents while automating student attendance via BLE ID cards and streaming live school bus locations.",
    approach:
      "Built role-specific native Android apps (Java, Android SDK) integrated with BLE ID card detection, backed by a Node.js + MongoDB + Socket.IO server streaming live bus positions to a React Leaflet web monitor.",
    challenges: [
      "Coordinating distinct permissions and notification flows across Parent, Teacher, and Administrator Android apps.",
      "Synchronizing BLE student ID card attendance events and live school bus telemetry over Socket.IO in real time.",
    ],
    whatIDeveloped: [
      "Developed Parent, Teacher, and Administrator native Android applications for student records, workflows, and parent notifications.",
      "Integrated BLE student ID card attendance detection within the school mobile workflow.",
      "Built the live school bus tracking web application using React.js, Node.js, MongoDB, Socket.IO, and React Leaflet.",
    ],
    outcome:
      "Delivered as part of SIWI's education management and smart school transport suite.",
    technologies: [
      "Java",
      "Android SDK",
      "BLE",
      "React.js",
      "Node.js",
      "MongoDB",
      "Socket.IO",
      "React Leaflet",
    ],
    architectureLabel: "Multi-Role Mobile & Real-Time Bus Ecosystem",
    architectureNote:
      "Conceptual ecosystem visualization of the Android suite, BLE attendance, and React Leaflet web monitor.",
    architectureSteps: [
      {
        id: "apps",
        label: "Parent & Teacher Apps",
        sublabel: "Java · Android SDK",
        protocol: "Role Workflows",
        detail:
          "Dedicated Android apps supporting student management, administrator/teacher actions, and parent notifications.",
      },
      {
        id: "ble",
        label: "BLE ID Attendance",
        sublabel: "Student ID cards",
        protocol: "Bluetooth LE",
        detail:
          "Captures BLE-enabled student ID cards for reliable attendance tracking and automated parent alerts.",
      },
      {
        id: "socket",
        label: "Node.js + Socket.IO",
        sublabel: "Real-time sync hub",
        protocol: "Socket.IO · MongoDB",
        detail:
          "Broadcasts live bus telemetry and attendance synchronization across MongoDB, mobile clients, and web.",
      },
      {
        id: "web",
        label: "Bus Tracking Web",
        sublabel: "React.js · React Leaflet",
        protocol: "Live Map UI",
        detail:
          "Browser-based school bus monitoring dashboard rendering real-time positions on interactive Leaflet maps.",
      },
    ],
    visualTheme: "school",
    highlights: [
      { label: "Mobile Suite", value: "Parent, Teacher & Admin" },
      { label: "Hardware", value: "BLE Student ID Cards" },
      { label: "Live Map", value: "React Leaflet + Socket.IO" },
    ],
  },
  {
    id: "ble-configurator",
    number: "05",
    name: "BLE Sensor Configurator & Student ID Card System",
    shortName: "BLE Sensor Configurator",
    category: "IoT / Hardware Integration",
    filterGroup: "iot",
    status: "Hardware Field Utility · SIWI",
    role: "Android IoT & Hardware Integration Developer",
    overview:
      "Native Android hardware utility supporting BLE device discovery, QR-based device identification, UART serial parameter configuration, external sensor setup, and BLE attendance card detection.",
    problem:
      "Field engineers deploying GPS and sensor hardware needed a reliable Android utility to identify physical units, read and write UART parameters, and verify BLE student ID cards on site.",
    approach:
      "Combined QR-code device matching with Android BLE scanning and UART serial communication protocols so technicians can pair, inspect, and configure external hardware reliably from a smartphone.",
    challenges: [
      "Managing Android BLE scan/connection lifecycles reliably across field hardware units.",
      "Parsing and writing UART serial parameter frames accurately while pairing devices via QR identification.",
    ],
    whatIDeveloped: [
      "Implemented Android BLE device discovery, pairing, and communication workflows.",
      "Built QR-based device identification to match physical hardware units cleanly.",
      "Implemented UART serial interfaces to read hardware parameters, configure external sensors, and detect BLE student ID cards.",
    ],
    outcome:
      "Used as an Android hardware provisioning and BLE ID verification utility at SIWI.",
    technologies: ["Java", "Android SDK", "BLE", "QR Code", "UART"],
    architectureLabel: "Android-to-Hardware Provisioning Link",
    architectureNote:
      "Conceptual device-communication diagram illustrating QR pairing, BLE discovery, and UART serial configuration.",
    architectureSteps: [
      {
        id: "qr",
        label: "QR Identification",
        sublabel: "Physical unit match",
        protocol: "QR Code",
        detail:
          "Scans hardware QR code to identify the exact device before establishing a connection.",
      },
      {
        id: "ble-link",
        label: "BLE Discovery",
        sublabel: "Android BLE stack",
        protocol: "Bluetooth LE",
        detail:
          "Discovers nearby BLE peripherals, connects cleanly, and detects BLE student attendance card broadcasts.",
      },
      {
        id: "uart-io",
        label: "UART Serial I/O",
        sublabel: "Parameter read/write",
        protocol: "UART Serial",
        detail:
          "Reads active hardware parameters and writes external sensor configuration payloads over UART.",
      },
      {
        id: "verify",
        label: "Sensor & GPS Sync",
        sublabel: "Field verification",
        protocol: "Hardware Sync",
        detail:
          "Confirms updated sensor settings and synchronizes GPS and external sensor telemetry.",
      },
    ],
    visualTheme: "iot",
    highlights: [
      { label: "Protocols", value: "BLE + UART Serial" },
      { label: "Pairing", value: "QR Device Identification" },
      { label: "Platform", value: "Native Android (Java)" },
    ],
  },
  {
    id: "attendance-pro",
    number: "06",
    name: "GPS Geofencing, Route Monitoring & AttendancePro",
    shortName: "AttendancePro",
    category: "Location Intelligence / Android",
    filterGroup: "fleet",
    status: "Open Source Repository · GitHub",
    role: "Android & Geospatial Developer",
    overview:
      "Open-source-map Android application combining OSMDroid map visualization, Nominatim search, OpenRouteService routing, geofence/off-route alerts, and GPS + ZXing barcode-verified attendance.",
    problem:
      "Field teams and workplaces needed route monitoring, geofence/off-route boundary detection, and location-verified barcode attendance built on open mapping infrastructure.",
    approach:
      "Combined OpenStreetMap (OSMDroid), Nominatim geocoding, and OpenRouteService routing with real-time GPS geofence checks, ZXing barcode scanning, and local SQL persistence.",
    challenges: [
      "Evaluating live GPS coordinates against route corridors and geofence polygons cleanly on mobile.",
      "Combining geofence location verification with ZXing barcode ID scanning and structured SQL storage.",
    ],
    whatIDeveloped: [
      "Implemented interactive OSMDroid / OpenStreetMap route visualization with Nominatim search and OpenRouteService route calculation.",
      "Built geofence boundary alerts and off-route detection logic.",
      "Developed GPS + ZXing barcode-verified employee attendance tracking backed by SQL storage.",
    ],
    outcome:
      "Published as an open-source Android geospatial and attendance repository on GitHub.",
    technologies: [
      "Java",
      "Android SDK",
      "OSMDroid",
      "OpenStreetMap",
      "OpenRouteService",
      "Nominatim",
      "ZXing",
      "SQL",
    ],
    architectureLabel: "Open-Map Geofencing & Attendance Flow",
    architectureNote:
      "Conceptual geospatial workflow using open mapping services and barcode verification. Source code available on GitHub.",
    architectureSteps: [
      {
        id: "nominatim",
        label: "Nominatim Search",
        sublabel: "Open geocoding",
        protocol: "OpenStreetMap",
        detail:
          "Resolves addresses and site locations into coordinates using open Nominatim lookup.",
      },
      {
        id: "ors",
        label: "Route Calculation",
        sublabel: "OpenRouteService",
        protocol: "ORS + OSMDroid",
        detail:
          "Computes route geometry and renders paths and geofence zones on OSMDroid maps.",
      },
      {
        id: "geofence",
        label: "Geofence & Off-Route",
        sublabel: "Boundary monitoring",
        protocol: "Android GPS",
        detail:
          "Continuously checks active GPS coordinates against geofence boundaries and planned route corridors.",
      },
      {
        id: "barcode",
        label: "Verified Attendance",
        sublabel: "ZXing + SQL store",
        protocol: "GPS + ZXing · SQL",
        detail:
          "Requires valid geofence presence plus ZXing barcode ID scan before committing attendance logs to SQL.",
      },
    ],
    visualTheme: "map",
    githubUrl: "https://github.com/PatternDecoder88/AttendancePro",
    highlights: [
      { label: "Map Stack", value: "OSMDroid · ORS · Nominatim" },
      { label: "Detection", value: "Geofence & Off-Route" },
      { label: "Attendance", value: "GPS + ZXing Barcode" },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "siwi",
    company: "SIWI",
    role: "Software Developer (Android, Backend & IoT Systems)",
    period: "August 2025 – Present",
    current: true,
    initiatives: [
      {
        title: "GPS Tracking & Fleet Management",
        description:
          "Built native Android apps (Java, Android SDK) and Python backend services using MongoDB, MQTT, and TCP/IP to process multi-protocol GPS tracker data, display live vehicle positions, replay routes, manage geofences, enforce device access control, and export PDF and Excel reports.",
        tags: ["Java", "Android SDK", "Python", "FastAPI", "MongoDB", "MQTT", "TCP/IP"],
      },
      {
        title: "AI-Powered Fleet Assistant",
        description:
          "Developed a separate Python and FastAPI backend connected to MongoDB and existing GPS tracking services, using LLM tool-calling workflows to answer natural-language queries about vehicle status and trip history.",
        tags: ["Python", "FastAPI", "MongoDB", "LLM Integration", "Tool Calling"],
      },
      {
        title: "Education Management Applications",
        description:
          "Created School Parent and School Teacher Android apps supporting student records, administrator and teacher workflows, BLE student ID card attendance, school bus tracking, and parent notifications.",
        tags: ["Android SDK", "Java", "BLE", "School Bus Tracking"],
      },
      {
        title: "IoT & Hardware Integration",
        description:
          "Implemented Android BLE device communication, QR-based device pairing, and UART serial interfaces to read hardware parameters, configure external sensors, and sync GPS and sensor data.",
        tags: ["BLE", "QR Pairing", "UART", "Sensor Integration"],
      },
    ],
  },
  {
    id: "atm-infotech",
    company: "ATM Infotech",
    location: "Kandivali, Mumbai",
    role: "Android Application Developer",
    period: "January 2025 – August 2025",
    initiatives: [
      {
        title: "Parking Management System (ParkoMate)",
        description:
          "Built a native Android POS app for vehicle check-in and check-out with automated gate control, thermal ticket printing, payment gateway integration, and real-time data sync through C# REST APIs.",
        tags: ["Android POS", "Gate Control", "Thermal Printing", "Payment Gateway", "C# REST APIs"],
      },
      {
        title: "Seal Verification System (Coal Mining Operations)",
        description:
          "Developed an Android field app to capture and verify vehicle, driver, and security seal details with photo uploads, syncing unloading-point inspections via C# APIs and SQL databases.",
        tags: ["Android Field App", "Photo Uploads", "C# APIs", "SQL"],
      },
      {
        title: "Food Billing Application (Restaurant POS)",
        description:
          "Created a restaurant POS app for menu selection, bill calculation, receipt printing, and online/offline order synchronization backed by SQL and C# backend services.",
        tags: ["Restaurant POS", "Receipt Printing", "Offline Sync", "SQL", "C# Backend"],
      },
      {
        title: "Barcode Scanner, PDF Report Generator & Factory Attendance App",
        description:
          "Built a multi-format barcode scanner using ZXing and iText to generate structured PDF reports, along with a GPS-geofenced employee attendance app using barcode ID verification and local SQL storage.",
        tags: ["ZXing", "iText PDF", "GPS Geofencing", "Barcode Verification", "SQL"],
      },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "M.Sc. in Physics",
    institution: "Prof. Rajendra Singh (Rajju Bhaiya) University",
    status: "Completed",
    highlight: true,
  },
  {
    degree: "B.Sc. in Data Science and Applications",
    institution: "Indian Institute of Technology (IIT) Madras",
    status: "Nov 2023 – Present (Pursuing)",
    highlight: true,
  },
  {
    degree: "B.Sc. (Physics)",
    institution: "Prof. Rajendra Singh (Rajju Bhaiya) University",
    status: "Completed 2023 (55.6%)",
  },
  {
    degree: "HSC (Class XII, Science)",
    institution: "R.B.P.S. Intermediate College, Beerapur",
    status: "Completed 2019 (71.0%)",
  },
  {
    degree: "SSC (Class X)",
    institution: "R.B.P.S. Intermediate College, Beerapur",
    status: "Completed 2016 (83.0%)",
  },
];

export const CERTIFICATIONS = {
  issuer: "All India Council for Professional Training",
  subjects: [
    "C",
    "C++",
    "Java",
    "Python",
    "SQL",
    "DBMS",
    "Application Development",
    "WordPress Web Development",
  ],
  activities:
    "Participated in college web development workshops and coding competitions; volunteered as a mentor guiding junior developers on coding practices and project structure.",
};
