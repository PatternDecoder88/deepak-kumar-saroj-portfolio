export interface SkillCategory {
  id: string;
  title: string;
  shortLabel: string;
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
  overview: string;
  problem: string;
  whatIDeveloped: string[];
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
  initials: "DKS",
  title: "Software Developer",
  subtitle: "Mobile Applications · Backend Engineering · IoT · AI",
  headlineTag: "Software Developer | Mobile, Backend, IoT & AI Solutions",
  intro:
    "I build software systems that connect mobile experiences, backend infrastructure, real-world devices and intelligent automation.",
  supportingParagraph:
    "With hands-on engineering experience across native Android (Java), cross-platform React Native (Expo), and Python backend services (FastAPI, Flask), I develop production software spanning real-time GPS fleet platforms, MQTT and TCP/IP data pipelines, Bluetooth Low Energy and UART hardware tools, enterprise POS apps, and LLM tool-calling assistants.",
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
    label: "Mobile Apps",
    stack: "Android (Java) · React Native (Expo)",
    protocols: ["Android SDK", "TypeScript", "BLE", "GPS"],
    description:
      "Native Java and cross-platform Expo applications built for field operations, fleet visibility, healthcare CRM, POS billing, and school management.",
    projects: ["siwi-gps", "medix", "school-suite", "attendance-pro"],
  },
  {
    id: "backend",
    label: "Backend & Data",
    stack: "Python (FastAPI, Flask) · Node.js · MongoDB · SQL",
    protocols: ["REST APIs", "MQTT", "TCP/IP", "Socket.IO"],
    description:
      "API services, multi-protocol telemetry ingestion, real-time synchronization, JWT auth, and structured PDF/Excel reporting backed by MongoDB and SQL.",
    projects: ["siwi-gps", "siwi-ai", "medix", "school-suite"],
  },
  {
    id: "iot",
    label: "IoT & Hardware",
    stack: "BLE · UART · GPS Trackers · QR Identification",
    protocols: ["BLE GATT", "UART Serial", "QR Pairing", "Sensors"],
    description:
      "Direct Android-to-hardware utilities for BLE device discovery, QR-based pairing, UART serial configuration, sensor parameter tuning, and BLE ID attendance.",
    projects: ["siwi-gps", "ble-configurator", "school-suite"],
  },
  {
    id: "ai",
    label: "AI Integration",
    stack: "LLM Integration · AI Agents · Tool Calling",
    protocols: ["Tool Calling", "FastAPI", "Structured Queries"],
    description:
      "Dedicated conversational AI backends that invoke structured tools against MongoDB and GPS tracking services to answer natural-language fleet and CRM queries.",
    projects: ["siwi-ai", "medix"],
  },
];

export const ABOUT_NARRATIVE = [
  "My path in software engineering started with building native Android applications in Java for practical, on-the-ground operations—parking gates with thermal receipt printers, coal-mining seal verification apps, restaurant billing POS systems, and barcode-verified attendance tools. Working close to real operators taught me early that good software is measured by reliability in the field, not just how cleanly it looks on a slide.",
  "From native mobile development, my work naturally expanded across the rest of the stack. When a mobile app needs live vehicle positions, sensor readings, or multi-device synchronization, the interesting engineering happens where client apps meet backend infrastructure and physical hardware. Today at SIWI, I work across Android, Python backend services (FastAPI and Flask), MongoDB, MQTT and TCP/IP telemetry pipelines, BLE and UART hardware interfaces, and LLM tool-calling backends.",
  "Alongside native Android and backend systems, I build cross-platform React Native (Expo) applications and web monitoring dashboards with React.js, Node.js, and Socket.IO. Whether integrating a new GPS tracker protocol, configuring an external BLE sensor over UART, or wiring an AI assistant to query live fleet data, I focus on clean architecture, dependable data flow, and software that solves concrete operational problems.",
];

export const ENGINEERING_PRINCIPLES = [
  {
    title: "Practical Software Systems",
    detail:
      "Focused on end-to-end reliability across field devices, APIs, databases, and operational reporting.",
  },
  {
    title: "Hardware & Software Bridge",
    detail:
      "Hands-on integration with GPS trackers, BLE sensors, UART serial interfaces, thermal printers, and barcode scanners.",
  },
  {
    title: "Cross-Platform & Native",
    detail:
      "Comfortable shipping native Java Android apps, React Native (Expo) TypeScript apps, and React.js web dashboards.",
  },
  {
    title: "Applied AI Engineering",
    detail:
      "Connecting LLMs to structured backend tools and databases to turn raw operational data into natural-language answers.",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming Languages",
    shortLabel: "Programming",
    summary:
      "Core languages used daily across native Android development, Python backend services, TypeScript cross-platform apps, and database queries.",
    skills: ["Java", "Python", "JavaScript", "TypeScript", "C", "C++", "SQL"],
    relatedProjectIds: ["siwi-gps", "siwi-ai", "medix", "attendance-pro"],
  },
  {
    id: "mobile",
    title: "Mobile Development",
    shortLabel: "Mobile",
    summary:
      "Native Android engineering with Java/XML and cross-platform TypeScript apps with React Native (Expo), integrated with BLE and GPS hardware.",
    skills: [
      "Android SDK",
      "Android Studio",
      "Java",
      "XML",
      "Native Android Development",
      "React Native (Expo)",
      "BLE & GPS Integration",
    ],
    relatedProjectIds: ["siwi-gps", "medix", "school-suite", "ble-configurator", "attendance-pro"],
  },
  {
    id: "backend",
    title: "Backend Engineering",
    shortLabel: "Backend",
    summary:
      "RESTful APIs, telemetry ingestion services, authentication workflows, and AI tool-calling servers in Python, Node.js, and C# API integrations.",
    skills: ["Python", "FastAPI", "Flask", "Node.js", "REST APIs", "C# Backend APIs"],
    relatedProjectIds: ["siwi-gps", "siwi-ai", "medix", "school-suite"],
  },
  {
    id: "databases",
    title: "Databases",
    shortLabel: "Databases",
    summary:
      "Document and relational storage for high-frequency GPS telemetry, CRM records, POS orders, and offline-first local mobile persistence.",
    skills: ["MongoDB", "MySQL", "SQLite", "SQL"],
    relatedProjectIds: ["siwi-gps", "siwi-ai", "medix", "school-suite", "attendance-pro"],
  },
  {
    id: "realtime",
    title: "Real-Time Communication",
    shortLabel: "Real-Time",
    summary:
      "Low-latency bidirectional messaging and streaming telemetry pipelines powering live vehicle maps, school bus tracking, and synchronized alerts.",
    skills: ["MQTT", "TCP/IP", "Socket.IO", "Real-Time Data Synchronization"],
    relatedProjectIds: ["siwi-gps", "school-suite"],
  },
  {
    id: "iot",
    title: "IoT & Hardware",
    shortLabel: "IoT & Hardware",
    summary:
      "Direct communication with field hardware: multi-protocol GPS trackers, Bluetooth Low Energy peripherals, UART serial interfaces, and QR pairing.",
    skills: [
      "BLE",
      "UART",
      "GPS Trackers",
      "Sensor Integration",
      "QR Code Device Identification",
    ],
    relatedProjectIds: ["siwi-gps", "ble-configurator", "school-suite"],
  },
  {
    id: "ai",
    title: "AI Integration",
    shortLabel: "AI Integration",
    summary:
      "Conversational AI backends using LLM tool-calling workflows to retrieve live operational telemetry, trip summaries, and structured CRM assistance.",
    skills: ["LLM Integration", "AI Agents", "Tool Calling", "AI Backend Integration"],
    relatedProjectIds: ["siwi-ai", "medix"],
  },
  {
    id: "web",
    title: "Web Development",
    shortLabel: "Web",
    summary:
      "Interactive web interfaces for real-time transport monitoring dashboards and responsive web applications.",
    skills: ["React.js", "JavaScript", "HTML5", "CSS3", "WordPress"],
    relatedProjectIds: ["school-suite"],
  },
  {
    id: "maps",
    title: "Maps & Location Services",
    shortLabel: "Maps & Location",
    summary:
      "Open-source geospatial stacks for live map visualization, routing, reverse geocoding, geofence boundaries, and off-route monitoring.",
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
    title: "Development Tools",
    shortLabel: "Dev Tools",
    summary:
      "Daily version control, API verification, database inspection, and Linux development environments.",
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "MongoDB Compass",
      "Linux/Ubuntu",
      "Android Studio",
      "VS Code",
    ],
    relatedProjectIds: ["siwi-gps", "siwi-ai", "medix", "school-suite", "ble-configurator", "attendance-pro"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "siwi-gps",
    number: "01",
    name: "SIWI Enterprise GPS Tracking Platform",
    shortName: "SIWI GPS Platform",
    category: "Fleet Management / Android / Backend / IoT",
    filterGroup: "fleet",
    status: "Enterprise Production System · SIWI",
    overview:
      "A real-time vehicle tracking platform uniting multi-protocol GPS tracker ingestion, Python/FastAPI backend services, and native Android fleet applications.",
    problem:
      "Fleet operators managing diverse GPS tracker hardware needed a single real-time platform capable of normalizing multiple device protocols, monitoring live positions and sensors, enforcing device access control, and exporting operational reports.",
    whatIDeveloped: [
      "Built native Android applications (Java, Android SDK) for live vehicle position tracking, historical route playback, geofencing alerts, and sensor monitoring.",
      "Developed Python and FastAPI backend services using MongoDB, MQTT, and TCP/IP to ingest and process multi-protocol GPS tracker telemetry.",
      "Implemented device access control workflows and structured PDF and Excel report generation for fleet operations.",
    ],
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
    architectureLabel: "Conceptual Fleet Telemetry Pipeline",
    architectureNote:
      "Illustrative architecture diagram of the ingestion and monitoring flow. Proprietary enterprise platform — no public live demo.",
    architectureSteps: [
      {
        id: "trackers",
        label: "GPS Trackers",
        sublabel: "Multi-protocol hardware",
        protocol: "TCP/IP · MQTT",
        detail:
          "Vehicle-mounted GPS devices and external sensors transmit location, ignition, and sensor telemetry packets.",
      },
      {
        id: "ingestion",
        label: "Telemetry Pipeline",
        sublabel: "Python / FastAPI",
        protocol: "Packet Parser",
        detail:
          "Backend services decode multi-protocol payloads, validate device access control, and evaluate geofence rules.",
      },
      {
        id: "storage",
        label: "MongoDB Store",
        sublabel: "Live & historical data",
        protocol: "MongoDB",
        detail:
          "Persists real-time coordinates, trip histories, sensor readings, and geofence boundary configurations.",
      },
      {
        id: "client",
        label: "Android Fleet App",
        sublabel: "Java · Android SDK",
        protocol: "REST + Live Sync",
        detail:
          "Displays live vehicle positions, replays historical routes, triggers geofence alerts, and exports PDF/Excel reports.",
      },
    ],
    visualTheme: "fleet",
    highlights: [
      { label: "Protocols", value: "MQTT & TCP/IP" },
      { label: "Core Stack", value: "Android · FastAPI · MongoDB" },
      { label: "Reporting", value: "PDF & Excel Export" },
    ],
  },
  {
    id: "siwi-ai",
    number: "02",
    name: "SIWI AI Fleet Assistant",
    shortName: "SIWI AI Assistant",
    category: "AI / Backend Engineering",
    filterGroup: "ai",
    status: "Enterprise Backend Service · SIWI",
    overview:
      "A dedicated conversational AI backend connected to MongoDB and GPS tracking services, using LLM tool-calling workflows to answer natural-language fleet questions.",
    problem:
      "Fleet managers frequently needed quick answers about vehicle status, trip summaries, and fleet activity without manually navigating multiple filter screens or exporting spreadsheets.",
    whatIDeveloped: [
      "Built a separate Python and FastAPI conversational AI backend integrated with existing GPS tracking services and MongoDB.",
      "Designed structured LLM tool-calling workflows that translate natural-language queries into deterministic backend lookups.",
      "Enabled natural-language retrieval of live vehicle status, trip history summaries, and fleet-level information.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "MongoDB",
      "LLM Integration",
      "Tool Calling",
      "REST APIs",
    ],
    architectureLabel: "Conceptual LLM Tool-Calling Workflow",
    architectureNote:
      "Conceptual architectural walkthrough of the tool-calling pipeline. Internal enterprise backend — not a live public endpoint.",
    architectureSteps: [
      {
        id: "query",
        label: "User Query",
        sublabel: "Natural language",
        protocol: "REST API",
        detail:
          "Operator asks a fleet question in plain language—such as current vehicle status or recent trip history.",
      },
      {
        id: "llm",
        label: "LLM Orchestrator",
        sublabel: "Intent & parameters",
        protocol: "LLM Integration",
        detail:
          "Interprets intent and selects the appropriate registered backend tool with structured arguments.",
      },
      {
        id: "tools",
        label: "Tool Calling",
        sublabel: "FastAPI handlers",
        protocol: "Python Tools",
        detail:
          "Executes validated read functions rather than letting the model guess or fabricate operational state.",
      },
      {
        id: "data",
        label: "GPS & MongoDB",
        sublabel: "Live telemetry store",
        protocol: "MongoDB · GPS APIs",
        detail:
          "Fetches live vehicle telemetry, trip summaries, and fleet records from MongoDB and GPS services.",
      },
      {
        id: "response",
        label: "Structured Response",
        sublabel: "Grounded answer",
        protocol: "JSON / Text",
        detail:
          "Returns a clear, grounded summary formatted directly from the retrieved fleet records.",
      },
    ],
    visualTheme: "ai",
    highlights: [
      { label: "Pattern", value: "LLM Tool Calling" },
      { label: "Backend", value: "Python · FastAPI" },
      { label: "Data Layer", value: "MongoDB + GPS Services" },
    ],
  },
  {
    id: "medix",
    number: "03",
    name: "MEDIX",
    shortName: "MEDIX CRM",
    category: "Field Sales / Healthcare CRM / Mobile & Backend",
    filterGroup: "mobile-crm",
    status: "Open Source Repository · GitHub",
    overview:
      "A 16-screen cross-platform healthcare field-sales CRM built with React Native (Expo) and TypeScript, backed by a Python/Flask and MongoDB API with eight AI assistant modules.",
    problem:
      "Field sales teams in healthcare need mobile-first tooling that ties together territory enquiries, call activity, WhatsApp follow-ups, quotations, bulk location imports, and AI assistance in one workflow.",
    whatIDeveloped: [
      "Engineered a 16-screen mobile CRM in React Native (Expo), TypeScript, and Zustand with React Native Maps and JWT-authenticated Python/Flask + MongoDB backend.",
      "Implemented email OTP registration, GPS-tagged sales enquiries, automated phone-call duration tracking, WhatsApp message templates, and quotation & order management.",
      "Built bulk Excel geocoding imports with SheetJS and integrated eight AI assistant modules to support field sales workflows.",
    ],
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
    architectureLabel: "Conceptual Healthcare CRM Architecture",
    architectureNote:
      "Illustrative module architecture derived from the project specification. Source code available on GitHub.",
    architectureSteps: [
      {
        id: "auth",
        label: "Mobile App (16 Screens)",
        sublabel: "Expo · TypeScript · Zustand",
        protocol: "Email OTP + JWT",
        detail:
          "Cross-platform field sales interface with email OTP onboarding, GPS-tagged enquiries, and map visualization.",
      },
      {
        id: "field",
        label: "Sales Operations",
        sublabel: "Calls · WhatsApp · Orders",
        protocol: "Native + Templates",
        detail:
          "Automated phone-call duration tracking, reusable WhatsApp templates, and quotation/order lifecycle management.",
      },
      {
        id: "api",
        label: "Flask API & Geocoding",
        sublabel: "Python · Flask · SheetJS",
        protocol: "REST + Bulk Excel",
        detail:
          "Processes bulk Excel geocoding imports, enforces JWT authentication, and persists records in MongoDB.",
      },
      {
        id: "ai-mods",
        label: "8 AI Assistant Modules",
        sublabel: "Embedded sales support",
        protocol: "AI Workflows",
        detail:
          "Eight specialized AI assistant modules integrated into the CRM backend to assist representatives in the field.",
      },
    ],
    visualTheme: "crm",
    githubUrl: "https://github.com/PatternDecoder88/Medix_Expo",
    highlights: [
      { label: "Mobile Scope", value: "16 Screens (Expo + TS)" },
      { label: "AI Modules", value: "8 Assistant Modules" },
      { label: "Data Import", value: "SheetJS Bulk Geocoding" },
    ],
  },
  {
    id: "school-suite",
    number: "04",
    name: "School Management Application Suite & Bus Tracking Web App",
    shortName: "School Suite & Bus App",
    category: "Education Technology / Mobile & Web",
    filterGroup: "edtech",
    status: "Production Platform · SIWI",
    overview:
      "A multi-role school management ecosystem combining Parent, Teacher, and Administrator Android apps with BLE ID card attendance and a real-time React Leaflet bus tracking web app.",
    problem:
      "Schools needed coordinated tools for student administration, reliable attendance capture without manual roll calls, parent alerts, and live visibility into school bus routes.",
    whatIDeveloped: [
      "Developed Parent, Teacher, and Administrator native Android applications (Java, Android SDK) supporting student records, role-based workflows, and parent notifications.",
      "Integrated Bluetooth Low Energy (BLE) student ID card attendance capture within the mobile workflow.",
      "Built a live school bus tracking web application using React.js, Node.js, MongoDB, Socket.IO, and React Leaflet.",
    ],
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
    architectureLabel: "Conceptual School & Transport Ecosystem",
    architectureNote:
      "Illustrative system overview showing mobile apps, BLE attendance, and real-time web tracking.",
    architectureSteps: [
      {
        id: "roles",
        label: "3 Android Role Apps",
        sublabel: "Parent · Teacher · Admin",
        protocol: "Java · Android SDK",
        detail:
          "Dedicated workflows for student management, classroom operations, and real-time parent notifications.",
      },
      {
        id: "ble-id",
        label: "BLE ID Attendance",
        sublabel: "Hardware card detection",
        protocol: "Bluetooth LE",
        detail:
          "Detects BLE-enabled student ID cards to record attendance events accurately and feed parent alerts.",
      },
      {
        id: "realtime-bus",
        label: "Node.js + Socket.IO",
        sublabel: "Real-time sync server",
        protocol: "Socket.IO · MongoDB",
        detail:
          "Streams live bus coordinates and attendance state updates between mobile clients, database, and web monitors.",
      },
      {
        id: "web-map",
        label: "Bus Tracking Web App",
        sublabel: "React.js · React Leaflet",
        protocol: "Live Map UI",
        detail:
          "Browser-based live school bus monitoring interface displaying vehicle positions on interactive Leaflet maps.",
      },
    ],
    visualTheme: "school",
    highlights: [
      { label: "Android Apps", value: "Parent, Teacher & Admin" },
      { label: "Attendance", value: "BLE Student ID Cards" },
      { label: "Web Map", value: "React Leaflet + Socket.IO" },
    ],
  },
  {
    id: "ble-configurator",
    number: "05",
    name: "BLE Sensor Configurator & Student ID Card System",
    shortName: "BLE Sensor Utility",
    category: "IoT / Hardware Integration",
    filterGroup: "iot",
    status: "Hardware Field Utility · SIWI",
    overview:
      "A native Android hardware utility for BLE device discovery, QR-code device identification, UART serial communication, external sensor configuration, and BLE attendance card detection.",
    problem:
      "Field technicians deploying GPS and sensor hardware needed a fast, dependable Android tool to identify physical devices, read internal parameters over UART, configure external sensors, and verify BLE ID cards on site.",
    whatIDeveloped: [
      "Implemented Android Bluetooth Low Energy (BLE) scanning, device discovery, and connection lifecycle management.",
      "Built QR-based device identification and pairing so technicians can connect to the right hardware unit without manual MAC lookup.",
      "Implemented UART serial communication interfaces to read hardware parameters, configure external sensors, and detect BLE attendance cards.",
    ],
    technologies: ["Java", "Android SDK", "BLE", "QR Code", "UART"],
    architectureLabel: "Conceptual Device-Communication Flow",
    architectureNote:
      "Illustrative hardware communication diagram showing Android-to-device provisioning over QR, BLE, and UART.",
    architectureSteps: [
      {
        id: "qr-scan",
        label: "QR Identification",
        sublabel: "Device matching",
        protocol: "QR Code",
        detail:
          "Scans hardware QR label to identify the target unit and initiate accurate device pairing.",
      },
      {
        id: "ble-pair",
        label: "BLE Discovery",
        sublabel: "Android BLE stack",
        protocol: "Bluetooth LE",
        detail:
          "Discovers nearby peripherals, establishes BLE sessions, and listens for BLE student attendance card broadcasts.",
      },
      {
        id: "uart",
        label: "UART Serial Link",
        sublabel: "Parameter read/write",
        protocol: "UART Serial",
        detail:
          "Reads live hardware parameters and writes external sensor configuration payloads directly to the device.",
      },
      {
        id: "sync",
        label: "Verify & Sync",
        sublabel: "GPS & sensor validation",
        protocol: "Hardware Sync",
        detail:
          "Confirms applied sensor settings and synchronizes GPS and external sensor data cleanly.",
      },
    ],
    visualTheme: "iot",
    highlights: [
      { label: "Interfaces", value: "BLE + UART Serial" },
      { label: "Pairing", value: "QR Device Identification" },
      { label: "Platform", value: "Native Android (Java)" },
    ],
  },
  {
    id: "attendance-pro",
    number: "06",
    name: "GPS Geofencing, Route Monitoring & AttendancePro",
    shortName: "AttendancePro & Geofencing",
    category: "Location Intelligence / Android",
    filterGroup: "fleet",
    status: "Open Source Repository · GitHub",
    overview:
      "An open-source-map Android application combining OSMDroid route visualization, Nominatim search, OpenRouteService routing, geofence/off-route alerts, and GPS + barcode-verified attendance.",
    problem:
      "Organizations operating field teams or factory shifts needed cost-effective location intelligence using open map stacks—supporting route planning, boundary/off-route alerts, and verified on-site attendance.",
    whatIDeveloped: [
      "Implemented interactive OpenStreetMap visualization via OSMDroid with Nominatim location search and OpenRouteService route calculation.",
      "Built geofence boundary alerts and off-route detection logic to monitor active movement against planned paths.",
      "Developed GPS and ZXing barcode-verified attendance tracking backed by SQL storage.",
    ],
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
    architectureLabel: "Conceptual Location Intelligence Flow",
    architectureNote:
      "Illustrative geospatial workflow using open mapping services and barcode verification. Source code available on GitHub.",
    architectureSteps: [
      {
        id: "search",
        label: "Nominatim Search",
        sublabel: "Geocoding & lookup",
        protocol: "OpenStreetMap",
        detail:
          "Resolves addresses and landmarks into coordinates without proprietary map licensing lock-in.",
      },
      {
        id: "routing",
        label: "Route Calculation",
        sublabel: "OpenRouteService",
        protocol: "ORS API + OSMDroid",
        detail:
          "Computes navigable routes and renders polylines, waypoints, and geofence polygons on OSMDroid.",
      },
      {
        id: "alerts",
        label: "Geofence & Off-Route",
        sublabel: "Live boundary checks",
        protocol: "Android GPS",
        detail:
          "Evaluates real-time GPS coordinates against active geofences and route corridors to trigger boundary or off-route alerts.",
      },
      {
        id: "verify",
        label: "Barcode Attendance",
        sublabel: "ZXing + SQL storage",
        protocol: "GPS + ZXing · SQL",
        detail:
          "Combines geofence location check with ZXing barcode ID scanning and stores attendance logs in SQL.",
      },
    ],
    visualTheme: "map",
    githubUrl: "https://github.com/PatternDecoder88/AttendancePro",
    highlights: [
      { label: "Map Stack", value: "OSMDroid · ORS · Nominatim" },
      { label: "Alerts", value: "Geofence & Off-Route" },
      { label: "Verification", value: "GPS + ZXing Barcode" },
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
