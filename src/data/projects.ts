export interface LocalizedText {
  es: string;
  en: string;
}

export interface Project {
  /** Human-readable name shown on the card. */
  name: string;
  /** GitHub repository name, used to enrich metadata at build time. */
  repo: string;
  description: LocalizedText;
  url: string;
  demo?: string | null;
  language?: string | null;
  stars?: number;
  topics?: string[];
}

/**
 * Curated portfolio selection. Keep this list short and intentional: these are
 * the projects we always want to show, with descriptions in both languages.
 * GitHub is only used to enrich star counts and demo URLs at build time.
 */
export const curatedProjects: Project[] = [
  {
    name: "Finance Tracker",
    repo: "finance-tracker",
    description: {
      es: "Aplicación web para gestionar finanzas personales: movimientos, categorías, presupuestos y reportes.",
      en: "Personal finance web app: transactions, categories, budgets and reports.",
    },
    url: "https://github.com/miguetech/finance-tracker",
    demo: "https://finance-tracker-web-phi.vercel.app",
    language: "TypeScript",
    topics: ["typescript", "fintech", "vercel"],
  },
  {
    name: "AppScript Finance Tracker",
    repo: "appscript-finance-tracker",
    description: {
      es: "App de facturación en Google Apps Script: facturas con PDF, clientes, gastos administrativos y reportes mensuales.",
      en: "Invoicing app built with Google Apps Script: PDF invoices, clients, administrative expenses and monthly reports.",
    },
    url: "https://github.com/miguetech/appscript-finance-tracker",
    language: "Google Apps Script",
    topics: ["google-apps-script", "invoicing", "pdf"],
  },
  {
    name: "Vety Control",
    repo: "vety-control",
    description: {
      es: "Sistema de gestión veterinaria: registro de pacientes, historial clínico y control de inventario.",
      en: "Veterinary management system: patient registry, medical history and stock control.",
    },
    url: "https://github.com/miguetech/vety-control",
    topics: ["management", "inventory"],
  },
  {
    name: "Frontend Science",
    repo: "frontend-science",
    description: {
      es: "Presentación y material del curso sobre fundamentos de frontend: HTML, CSS y JavaScript.",
      en: "Course presentation and material covering frontend fundamentals: HTML, CSS and JavaScript.",
    },
    url: "https://github.com/miguetech/frontend-science",
    language: "HTML",
    topics: ["html", "css", "javascript"],
  },
  {
    name: "PAdventures Spoilers",
    repo: "padventures-spoilers",
    description: {
      es: "Herramienta de consulta de información y estadísticas para el juego PAdventures.",
      en: "Information and stats browser for the PAdventures game.",
    },
    url: "https://github.com/miguetech/padventures-spoilers",
    language: "TypeScript",
    topics: ["typescript", "gaming"],
  },
  {
    name: "Sales Management Backend",
    repo: "sales_managment_system_backend",
    description: {
      es: "Backend para un sistema de gestión de ventas con API REST y base de datos.",
      en: "Backend for a sales management system with a REST API and database.",
    },
    url: "https://github.com/miguetech/sales_managment_system_backend",
    topics: ["backend", "rest-api"],
  },
];
