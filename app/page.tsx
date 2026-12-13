"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Code2,
  Factory,
  FileText,
  FolderKanban,
  Layers3,
  Mail,
  Menu,
  Moon,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  Terminal,
  UserRound,
  Workflow,
  X,
  GraduationCap,
  BookOpen,
  Camera,
  Languages,
  MapPin,
  Phone,
  Send,
  Github,
} from "lucide-react";

type Project = {
  id: string;
  title: string;
  category: string;
  summary: string;
  stack: string[];
  status: string;
  number: string;
  context: string;
  details: string[];
  focus: string;
};

const projects: Project[] = [
  {
    id: "inhouse-erp",
    number: "PRJ-001",
    category: "ERP & HRMS",
    status: "Implemented workstream",
    title:
      "In-house ERPNext implementation — HRMS, payroll & enterprise workflows",
    summary:
      "Three-year body of implementation work spanning HRMS, CRM, Selling, Accounting, Stock, Projects, Assets and Buying, with substantial organization-specific extensions.",
    context:
      "The in-house ERPNext implementation required adapting standard modules to operational rules, statutory requirements and interconnected business processes.",
    details: [
      "Worked across Human Resources & Payroll, CRM, Selling, Accounting, Stock & Inventory, Projects, Assets and Buying.",
      "Implemented rule-based attendance classifications including Full Day, Half Day, Quarter Day, Three-Quarter Day, Late, Early Check-out and Late & Early.",
      "Extended payroll calculations to use attendance categories and predefined salary weightages, including distinct late and early deduction rules.",
      "Developed a multi-source biometric attendance consolidation utility for multiple locations, different employee IDs across machines, cross-location check-in/check-out and mobile attendance records.",
      "Applied source prioritization with mobile application attendance as the last priority, generated ERPNext-compatible Employee Checkin CSVs and allowed review before import.",
    ],
    focus:
      "ERP implementation · attendance evaluation · payroll rules · biometric consolidation",
    stack: [
      "ERPNext",
      "Frappe HRMS",
      "Python",
      "JavaScript",
      "CSV",
      "Biometric systems",
    ],
  },
  {
    id: "sales-crm",
    number: "PRJ-002",
    category: "ERP & HRMS",
    status: "Implemented workstream",
    title: "CRM and sales lifecycle automation",
    summary:
      "Customized product-based document numbering, department-level naming-series authorization and GSTIN-based Lead-to-Customer conversion.",
    context:
      "The organization needed consistent product category identification and controlled customer creation from Lead through Quotation, Sales Order, Invoice and Delivery Note.",
    details: [
      "Implemented product-based naming series across Lead, Quotation, Sales Order and Sales Invoice, carrying product category identification through document conversion.",
      "Built centralized mapping between employee departments, document types and permitted naming series to reduce incorrect manual selection.",
      "Added a dedicated Create Customer action from Lead, supporting GSTIN-based customer details and linking the created Customer back to the Lead.",
      "Updated Lead conversion status and improved visibility of whether a Lead had been converted.",
      "Supported the connected Lead → Quotation → Sales Order → Sales Invoice lifecycle, with Delivery Note generation where applicable.",
    ],
    focus:
      "CRM customization · document lifecycle · naming-series controls · customer onboarding",
    stack: ["ERPNext CRM", "Selling", "Python", "JavaScript", "GSTIN"],
  },
  {
    id: "project-asset",
    number: "PRJ-003",
    category: "ERP & HRMS",
    status: "Implemented workstream",
    title: "Project access control and statutory asset depreciation",
    summary:
      "Extended project and task visibility based on employee allocation and adapted asset depreciation for applicable Indian Income Tax requirements.",
    context:
      "The implementation required tighter project confidentiality and depreciation calculations aligned with the organization's statutory accounting needs.",
    details: [
      "Restricted employee visibility to Projects assigned to them.",
      "Restricted Task visibility according to employee allocation and prevented access to unrelated project work.",
      "Implemented the Asset Management module.",
      "Customized the standard asset depreciation mechanism to accommodate applicable Income Tax depreciation requirements in India.",
    ],
    focus:
      "Role-based project access · asset accounting · depreciation customization",
    stack: ["ERPNext Projects", "ERPNext Assets", "Python", "Permissions"],
  },
  {
    id: "distribution-stock",
    number: "PRJ-004",
    category: "Automation",
    status: "Implemented workstream",
    title: "Document-based internal stock transfer & warehouse control",
    summary:
      "Designed a controlled inter-warehouse transfer process using transactional documents, warehouse responsibility mapping and approval workflows.",
    context:
      "Instead of relying only on direct Stock Entry movements, the business required document-based dispatch and receipt records to reflect its operating and GST documentation practices.",
    details: [
      "Generated Delivery Notes for applicable intra-state transfers and Sales Invoices for applicable inter-state transfers, according to the configured transaction requirements.",
      "Created Purchase Receipts at the receiving warehouse and corresponding Purchase Invoices as required by the business process.",
      "Implemented Warehouse In-Charge mapping and restricted warehouse operations according to assigned responsibility.",
      "Customized Material Requests to infer the Warehouse In-Charge's warehouse, record the requesting employee and follow configured approval hierarchy.",
      "Improved traceability and accountability across warehouse dispatch, receipt and stock movement.",
    ],
    focus:
      "Inventory workflow engineering · warehouse controls · document traceability",
    stack: [
      "ERPNext Stock",
      "Buying",
      "Selling",
      "Workflows",
      "Python",
      "JavaScript",
    ],
  },
  {
    id: "post-sale-discount",
    number: "PRJ-005",
    category: "Automation",
    status: "Implemented workstream",
    title: "Post-Sale Discount Management application",
    summary:
      "Built a custom DocType and settlement workflow to track supplier price differences between Purchase Orders and Purchase Invoices.",
    context:
      "When the supplier's invoice rate exceeded the agreed Purchase Order rate, the additional amount was expected to be returned through a Debit Note or another agreed settlement. These recoveries could be overlooked without a tracking mechanism.",
    details: [
      "Compared Purchase Order item rates with Purchase Invoice item rates.",
      "Identified increased purchase rates and calculated the difference between agreed and actual rates.",
      "Created supplier-wise Post-Sale Discount records to track the outstanding adjustment.",
      "Implemented Pending, Partially Adjusted and Adjusted settlement statuses.",
      "Added a settlement action to record adjustments against the outstanding amount and a report to monitor discount values and settlement progress.",
    ],
    focus:
      "Custom DocType · procurement controls · supplier settlement tracking",
    stack: [
      "ERPNext Buying",
      "Python",
      "Frappe DocType",
      "Reports",
      "Workflows",
    ],
  },
  {
    id: "promo-calculator",
    number: "PRJ-006",
    category: "Automation",
    status: "Implemented workstream",
    title: "Promotional Discount Calculator & custom schemes",
    summary:
      "Developed a real-time calculator to evaluate ERPNext promotional schemes during invoice preparation and support additional business-specific discount conditions.",
    context:
      "The organization needed promotional discounts to be evaluated and visible while preparing invoices, including schemes not fully represented by standard configuration.",
    details: [
      "Evaluated existing ERPNext Promotional Schemes dynamically during invoice preparation.",
      "Calculated applicable discounts and displayed the result to users while preparing invoices.",
      "Supported customized promotional conditions.",
      "Implemented additional MOU-Based and Early Bird discount schemes, along with other configured business-specific conditions.",
    ],
    focus: "Pricing logic · real-time calculations · sales automation",
    stack: ["ERPNext Selling", "Python", "JavaScript", "Promotional Schemes"],
  },
  {
    id: "hrms-central",
    number: "PRJ-007",
    category: "ERP & HRMS",
    status: "Implementation in phases",
    title: "HRMS attendance-to-payroll processing utility",
    summary:
      "Created a centralized interface to process biometric logs, import Employee Checkins, generate Attendance records and access Payroll Entry and Salary Slip creation.",
    context:
      "The HR team previously navigated multiple DocTypes to complete the attendance-to-payroll process. The utility brings the key steps into a single guided interface.",
    details: [
      "Processes raw biometric logs and converts them into ERPNext-compatible records.",
      "Displays processed attendance data and import counts before importing Employee Checkins.",
      "Provides attendance generation from Employee Checkins directly through the utility.",
      "Provides access to Payroll Entry creation and Salary Slip generation from the same interface.",
      "Work is described in the source as progressing through implementation phases.",
    ],
    focus:
      "HR operations automation · guided processing · attendance-to-payroll workflow",
    stack: [
      "Frappe HRMS",
      "Python",
      "JavaScript",
      "Employee Checkin",
      "Payroll",
    ],
  },
  {
    id: "earned-leave",
    number: "PRJ-008",
    category: "ERP & HRMS",
    status: "Implemented customization",
    title: "Earned Leave validity management",
    summary:
      "Extended earned leave carry-forward behavior with configurable validity periods so unused carried-forward balances do not remain available indefinitely.",
    context:
      "The organization's leave policy required carried-forward earned leave to remain usable only for a defined period.",
    details: [
      "Maintained earned leave balances and carry-forward behavior.",
      "Introduced defined validity periods for carried-forward earned leave.",
      "Applied leave availability rules according to configured validity.",
    ],
    focus: "Leave policy customization · HRMS business rules",
    stack: ["Frappe HRMS", "Leave Allocation", "Python"],
  },
  {
    id: "tally-connector",
    number: "PRJ-009",
    category: "Integrations",
    status: "Developed application",
    title: "ERPNext–Tally connector",
    summary:
      "Developed an integration application to synchronize customer and sales-related records from ERPNext to Tally with company validation and GUID-based matching.",
    context:
      "The integration needed to ensure that records were posted to the correct company in Tally and that corresponding records could be identified consistently.",
    details: [
      "Supports posting Customers, Sales Invoices and other supported business documents from ERPNext to Tally.",
      "Validates the company context before synchronization.",
      "Checks that the ERPNext company matches the company currently open in Tally and restricts synchronization when they differ.",
      "Uses GUID-based identification and matching to maintain synchronization consistency.",
      "Adds data validation before posting to reduce incorrect entries, duplicate records and company-level synchronization errors.",
    ],
    focus:
      "Accounting integration · data validation · cross-system identity matching",
    stack: ["ERPNext", "Tally", "Python", "XML/API integration", "GUID"],
  },
  {
    id: "einvoice-eway",
    number: "PRJ-010",
    category: "Integrations",
    status: "Implemented integration",
    title: "E-Invoice & E-Way Bill integration",
    summary:
      "Integrated statutory E-Invoice and E-Way Bill generation into ERPNext transaction workflows through compliant API services.",
    context:
      "The goal was to allow users to generate and manage statutory electronic documents directly from ERPNext rather than handling the process separately.",
    details: [
      "Integrated with applicable government-compliant API services.",
      "Implemented E-Invoice and E-Way Bill generation.",
      "Handled API requests, responses and validation errors.",
      "Connected the integration to existing ERPNext transaction workflows.",
    ],
    focus: "Government API integration · statutory document automation",
    stack: [
      "ERPNext",
      "REST APIs",
      "Python",
      "JSON",
      "E-Invoice",
      "E-Way Bill",
    ],
  },
  {
    id: "pdf-signer",
    number: "PRJ-011",
    category: "Integrations",
    status: "Developed application",
    title: "Digital PDF Signer — ERPNext and desktop signing application",
    summary:
      "Developed a digital PDF signing solution combining an ERPNext application with a desktop client that communicates with a physical DSC token or e-Pass.",
    context:
      "The solution separates document request management from the hardware-dependent signing operation, supporting automated and token-based signing workflows.",
    details: [
      "Implemented API-based signing: systems submit PDFs through an API, the application processes the request and returns the signed document.",
      "Implemented FTP-based signing: the application monitors a configured FTP location, processes incoming PDFs and makes signed files available through the configured workflow.",
      "Developed a dedicated desktop application to communicate with the connected Digital Signature Certificate token or e-Pass.",
      "The desktop workflow receives a PDF from ERPNext, communicates with the signing device, signs the document and returns the signed PDF.",
      "Separated ERPNext document management and request processing from physical signing-device communication.",
    ],
    focus:
      "Desktop application development · hardware integration · document signing workflows",
    stack: [
      "ERPNext",
      "Python",
      "Desktop application",
      "DSC token",
      "FTP",
      "APIs",
      "PDF",
    ],
  },
  {
    id: "core-platform",
    number: "PRJ-012",
    category: "Product Engineering",
    status: "Reusable architecture",
    title: "Centralized reusable ERPNext core application",
    summary:
      "Contributed to a shared core application that consolidates common ERPNext functionality for reuse across multiple ERPNext implementations.",
    context:
      "Common functionality had initially been implemented separately in different client apps. Maintaining duplicated logic increased maintenance effort and risked inconsistent behavior.",
    details: [
      "Centralized reusable Python classes, server-side methods, business logic, utility functions, common customizations and shared processing mechanisms.",
      "Allowed individual client applications to import and extend shared components according to their own requirements.",
      "Focused on reducing duplicated implementation and maintaining common behavior from a central application.",
      "Established a structure intended to improve consistency, maintainability and scalability across future ERPNext implementations.",
    ],
    focus: "Application architecture · code reuse · multi-client extensibility",
    stack: ["Frappe Framework", "ERPNext", "Python", "Hooks", "Reusable apps"],
  },
];

const navGroups = [
  {
    label: "WORKSPACE",
    items: [
      { id: "overview", label: "Overview", icon: Layers3 },
      { id: "about", label: "About me", icon: UserRound },
      { id: "expertise", label: "Expertise", icon: Sparkles },
      { id: "operations", label: "Business & operations", icon: Factory },
    ],
  },
  {
    label: "PROFESSIONAL",
    items: [
      {
        id: "experience",
        label: "Professional journey",
        icon: BriefcaseBusiness,
      },
      { id: "projects", label: "Projects", icon: FolderKanban },
    ],
  },
  {
    label: "RESOURCES",
    items: [
      { id: "stack", label: "Technology stack", icon: Terminal },
      { id: "contact", label: "Contact", icon: Mail },
    ],
  },
];

const allNavItems = navGroups.flatMap((group) => group.items);

function IconButton({
  children,
  label,
  onClick,
  className = "",
}: {
  children: React.ReactNode;
  label: string;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      aria-label={label}
      title={label}
      onClick={onClick}
      className={`icon-button ${className}`}
    >
      {children}
    </button>
  );
}

export default function Home() {
  const [active, setActive] = useState("overview");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const [light, setLight] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [summaryLength, setSummaryLength] = useState(0);

  const journeySummary = `I’m Piyush Shukla, also known as PANDITOFCODES — an ERPNext and Frappe implementation professional with a full-stack development foundation, based in Kanpur, India.\n\nMy professional journey at Opticode Technologies Pvt. Ltd. began in May 2024, when I joined as the founding member of its ERPNext implementation project. I helped establish the implementation workstream while other projects were already running within the organization.\n\nMy role connects business understanding with technical delivery. I gather requirements, discuss standard business processes and terminology with Chartered Accountants, and coordinate with the CTO when needed. I translate those discussions into implementation tasks, plan the work, and coordinate delivery with a junior developer. I also contribute to team growth as the ERPNext team expands.\n\nAlongside development, I manage the ERPNext delivery environment: creating benches and sites, handling code merges and updates, and coordinating deployments. I introduced engineering practices including unit testing, CI/CD pipelines and pull-request reviews to make delivery more structured and reliable.\n\nMy ERPNext work spans HRMS and payroll, attendance processing, CRM and sales workflows, accounting, inventory and warehouse management, projects, assets, buying and business process automation. Selected solutions include attendance and salary calculation customizations, multi-source biometric attendance consolidation, product-based sales document numbering, GSTIN-based customer creation, controlled stock transfers, warehouse approvals, supplier discount settlement, promotional discount calculations and earned-leave validity management.\n\nI have also developed and integrated applications for ERPNext–Tally synchronization, E-Invoice and E-Way Bill workflows, and digital PDF signing using physical DSC tokens through API, FTP and desktop-based workflows. I contributed to a centralized reusable Frappe application architecture to reduce duplicated business logic across implementations. Client identities are intentionally kept confidential.\n\nMy technical toolkit includes Python, JavaScript, ERPNext, Frappe Framework, Frappe HRMS, MariaDB, Redis, Linux/Ubuntu, Nginx, Git, GitHub, REST APIs, JSON, XML, unit testing, pytest, ruff and CI/CD. My earlier full-stack foundation includes React, Node.js, Express, MongoDB, HTML and CSS.\n\nI hold a Bachelor of Computer Applications from Chhatrapati Shahu Ji Maharaj University, completed at Jagran College of Arts, Science & Commerce (2019–2022).\n\nI approach engineering by first understanding the real business problem, then designing a practical solution that is maintainable, reusable and clear for the people who use it. I enjoy working across functional discussions, application development, infrastructure and team collaboration.`;

  useEffect(() => {
    if (!summaryOpen) return;
    setSummaryLength(0);
    const timer = window.setInterval(() => {
      setSummaryLength((current) => {
        if (current >= journeySummary.length) {
          window.clearInterval(timer);
          return current;
        }
        return Math.min(current + 5, journeySummary.length);
      });
    }, 16);
    return () => window.clearInterval(timer);
  }, [summaryOpen, journeySummary.length]);

  useEffect(() => {
    if (!summaryOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSummaryOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [summaryOpen]);

  const filteredProjects = useMemo(
    () =>
      projects.filter((project) => {
        const matchesFilter = filter === "All" || project.category === filter;
        const q = query.trim().toLowerCase();
        const searchable = [
          project.title,
          project.category,
          project.summary,
          project.context,
          project.focus,
          ...project.stack,
          ...project.details,
        ]
          .join(" ")
          .toLowerCase();
        return matchesFilter && (!q || searchable.includes(q));
      }),
    [filter, query],
  );

  const go = (id: string) => {
    setActive(id);
    setDrawerOpen(false);
    setSelected(null);
    if (id === "overview") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const jumpResults = (value: string) => {
    setQuery(value);
    setSearchOpen(false);
    setActive("projects");
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className={light ? "app-shell light-theme" : "app-shell"}>
      <aside
        className={`sidebar ${collapsed ? "sidebar-collapsed" : ""} ${drawerOpen ? "sidebar-open" : ""}`}
      >
        <div className="brand-row">
          <div className="brand-mark">
            P<span>.</span>
          </div>
          {!collapsed && (
            <div className="brand-copy">
              <strong>P / WORKSPACE</strong>
              <small>PERSONAL PROFESSIONAL SPACE</small>
            </div>
          )}
          <button
            className="mobile-close"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close navigation"
          >
            <X size={18} />
          </button>
        </div>
        <div className="workspace-switch">
          <div className="workspace-avatar">PW</div>
          {!collapsed && (
            <>
              <div>
                <strong>Personal workspace</strong>
                <small>Portfolio environment</small>
              </div>
              <ChevronDown size={14} className="muted-icon" />
            </>
          )}
        </div>
        <nav className="side-nav" aria-label="Portfolio navigation">
          {navGroups.map((group) => (
            <div className="nav-group" key={group.label}>
              <div className="nav-heading">
                {!collapsed ? group.label : "···"}
              </div>
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => go(item.id)}
                    className={`nav-item ${active === item.id ? "active" : ""}`}
                    title={collapsed ? item.label : undefined}
                  >
                    <Icon size={17} />
                    {!collapsed && <span>{item.label}</span>}
                    {!collapsed && active === item.id && (
                      <span className="nav-active-dot" />
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>
        {!collapsed && (
          <div className="sidebar-bottom">
            <div className="sidebar-card">
              <div className="status-line">
                <span className="status-dot" /> Professional conversations
              </div>
              <p>
                Interested in thoughtful work across ERP, engineering and
                business systems.
              </p>
              <button onClick={() => go("contact")}>
                Start a conversation <ArrowUpRight size={14} />
              </button>
            </div>
            <div className="sidebar-footer">
              <span>WORKSPACE v1.7</span>
              <span>© 2026</span>
            </div>
          </div>
        )}
        <button
          className="collapse-toggle"
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <ArrowLeft size={15} />
          {!collapsed && <span>Collapse sidebar</span>}
        </button>
      </aside>

      {drawerOpen && (
        <button
          className="drawer-backdrop"
          aria-label="Close navigation overlay"
          onClick={() => setDrawerOpen(false)}
        />
      )}

      <section className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <IconButton
              label="Open navigation"
              className="mobile-menu"
              onClick={() => setDrawerOpen(true)}
            >
              <Menu size={19} />
            </IconButton>
            <div className="breadcrumb">
              <span>Workspace</span>
              <ChevronRight size={14} />
              <strong>
                {allNavItems.find((item) => item.id === active)?.label ||
                  "Overview"}
              </strong>
            </div>
          </div>
          <div className="topbar-actions">
            <div
              className={`global-search ${searchOpen ? "search-expanded" : ""}`}
            >
              <Search size={16} />
              <input
                value={query}
                onFocus={() => setSearchOpen(true)}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") jumpResults(query);
                  if (event.key === "Escape") setSearchOpen(false);
                }}
                placeholder="Search projects, skills..."
                aria-label="Search projects and skills"
              />
              <kbd>⌘ K</kbd>
              {searchOpen && (
                <button
                  className="search-go"
                  onClick={() => jumpResults(query)}
                  aria-label="Search"
                >
                  <ArrowRight size={14} />
                </button>
              )}
            </div>
            <IconButton
              label={light ? "Switch to dark theme" : "Switch to light theme"}
              onClick={() => setLight(!light)}
            >
              {light ? <Moon size={17} /> : <Sun size={17} />}
            </IconButton>
            <div className="profile-chip">
              <div className="profile-avatar">P</div>
              <div className="profile-name">
                <strong>Piyush</strong>
                <small>Portfolio</small>
              </div>
            </div>
          </div>
        </header>

        <div className="page-content" id="overview">
          <section className="welcome-row">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" /> PROFESSIONAL OVERVIEW{" "}
                <span className="eyebrow-muted">/ 001</span>
              </div>
              <h1>
                Building systems.
                <br />
                <span>Solving real problems.</span>
              </h1>
              <p className="hero-description">
                I’m Piyush Shukla — an ERPNext implementation and
                application-development professional at Opticode Technologies
                Pvt. Ltd., where I have been building the ERPNext implementation
                practice since May 2024. My work spans business analysis,
                solution design, engineering, team coordination and delivery
                infrastructure.
              </p>
              <div className="developer-handle">
                PANDITOFCODES <span>·</span> DEVELOPER IDENTITY
              </div>
              <div className="hero-actions">
                <button
                  className="button-primary"
                  onClick={() => go("projects")}
                >
                  Explore selected work <ArrowUpRight size={16} />
                </button>
                <button
                  className="button-secondary"
                  onClick={() => go("contact")}
                >
                  Let’s connect <ArrowRight size={15} />
                </button>
                <button
                  className="button-secondary"
                  onClick={() => setSummaryOpen(true)}
                >
                  Summarise my journey <Sparkles size={15} />
                </button>
                <a
                  className="button-secondary"
                  href="/piyush-shukla-resume.pdf"
                  download
                >
                  Download Resume <FileText size={15} />
                </a>
                <a
                  className="button-secondary"
                  href="https://t.me/panditofcodes_bot"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Meet Podes AI <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
            <div className="hero-visual">
              <div className="visual-orbit orbit-one" />
              <div className="visual-orbit orbit-two" />
              <div className="visual-core">
                <div className="visual-wordmark" aria-label="PANDIT OF CODES">
                  <span>&lt;PANDIT</span>
                  <i>/</i>
                  <span>OF</span>
                  <i>/</i>
                  <span>CODES&gt;</span>
                </div>
                <small>ENGINEER / BUILDER</small>
              </div>
              <div className="orbit-tag tag-top">
                <Code2 size={13} /> ENGINEERING
              </div>
              <div className="orbit-tag tag-bottom">
                <Workflow size={13} /> BUSINESS SYSTEMS
              </div>
              <div className="visual-index">FIG 01 — SYSTEMS THINKING</div>
            </div>
          </section>

          <section
            className="metrics-grid"
            aria-label="Professional focus areas"
          >
            <div className="metric-card">
              <span className="metric-label">EXPERIENCE</span>
              <strong>Nearly 3 years</strong>
              <small>ERP implementation & development</small>
            </div>
            <div className="metric-card">
              <span className="metric-label">CORE DOMAIN</span>
              <strong>ERP & Frappe</strong>
              <small>Multi-module implementations</small>
            </div>
            <div className="metric-card">
              <span className="metric-label">ENGINEERING</span>
              <strong>Custom solutions</strong>
              <small>Workflows · Apps · Integrations</small>
            </div>
            <div className="metric-card metric-status">
              <span className="metric-label">ARCHITECTURE</span>
              <strong>
                <i className="status-dot" /> Reusable systems
              </strong>
              <small>Shared core · Client apps</small>
            </div>
          </section>

          <section className="content-section" id="about">
            <div className="section-heading">
              <div>
                <div className="eyebrow">01 / PROFILE</div>
                <h2>
                  More than code.
                  <br />
                  <span>A business-first mindset.</span>
                </h2>
              </div>
              <span className="section-caption">
                Background, education & interests
              </span>
            </div>
            <div className="about-grid">
              <div className="profile-photo-card">
                <div className="profile-photo-frame">
                  <img
                    src="/profile-photo.webp"
                    alt="Portrait of Piyush Shukla"
                  />
                  <span>PIYUSH SHUKLA</span>
                </div>
                <div className="profile-photo-caption">
                  <i className="status-dot" /> PANDITOFCODES{" "}
                  <small>DEVELOPER IDENTITY</small>
                </div>
              </div>
              <div className="about-copy">
                <p className="lead-copy">
                  I’m Piyush Shukla — also known by my developer handle,
                  PANDITOFCODES — a developer from Kanpur, India. My journey
                  began with full-stack web development and has grown into
                  enterprise application engineering, ERP implementation and
                  business process automation.
                </p>
                <p>
                  I have a Bachelor of Computer Applications background and an
                  early foundation in the MERN stack. That foundation gave me
                  practical exposure to building responsive interfaces,
                  connecting frontend applications to backend services, working
                  with APIs and managing application data.
                </p>
                <p>
                  Since May 2024, I have been a founding member of the ERPNext
                  implementation project at Opticode Technologies Pvt. Ltd. My
                  responsibilities span requirement discovery, process
                  discussions with Chartered Accountants and the CTO, technical
                  solution planning, developer coordination, server and site
                  management, and engineering practices including unit testing,
                  CI/CD and pull-request reviews. My technical work extends
                  across ERPNext and the Frappe Framework, including reusable
                  application architecture, HRMS and payroll workflows,
                  integrations, document customizations and permissions.
                </p>
                <p>
                  I enjoy understanding the operating problem behind a
                  requirement before choosing the technical solution. I bring a
                  problem-solving mindset, work comfortably both independently
                  and with a team, and value continuous learning. I see software
                  as part of a larger system in which people, processes, data
                  and technology need to work together.
                </p>
              </div>
              <div className="principles-card">
                <div className="principle">
                  <span>01</span>
                  <div>
                    <strong>Understand the process</strong>
                    <small>
                      Start with the business problem, not the tool.
                    </small>
                  </div>
                </div>
                <div className="principle">
                  <span>02</span>
                  <div>
                    <strong>Engineer with intent</strong>
                    <small>
                      Build maintainable solutions that respect the platform.
                    </small>
                  </div>
                </div>
                <div className="principle">
                  <span>03</span>
                  <div>
                    <strong>Improve the outcome</strong>
                    <small>Value usefulness, reliability and adoption.</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="profile-detail-grid">
              <article className="profile-detail-card">
                <div className="profile-detail-heading">
                  <GraduationCap size={17} />
                  <span>EDUCATION</span>
                </div>
                <h3>Bachelor of Computer Applications</h3>
                <p>Chhatrapati Shahu Ji Maharaj University</p>
                <small>
                  Jagran College of Arts, Science & Commerce · 2019–2022
                </small>
              </article>
              <article className="profile-detail-card">
                <div className="profile-detail-heading">
                  <Code2 size={17} />
                  <span>DEVELOPMENT FOUNDATION</span>
                </div>
                <h3>Full Stack MERN Developer</h3>
                <p>Frontend, backend and database fundamentals</p>
                <small>
                  React.js · Express.js · Node.js · MongoDB · Bootstrap
                </small>
              </article>
              <article className="profile-detail-card">
                <div className="profile-detail-heading">
                  <MapPin size={17} />
                  <span>BASED IN</span>
                </div>
                <h3>Kanpur, India</h3>
                <p>Working across software and business systems</p>
                <small>
                  Open to meaningful technical and business conversations
                </small>
              </article>
              <article className="profile-detail-card">
                <div className="profile-detail-heading">
                  <Github size={17} />
                  <span>DEVELOPER PROFILE</span>
                </div>

                <h3>
                  <a
                    href="https://github.com/panditofcodes"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="profile-external-link"
                  >
                    @panditofcodes
                    <ArrowUpRight size={17} />
                  </a>
                </h3>

                <p>GitHub Developer Profile</p>
                <small>Code · Projects · Open-source work</small>
              </article>
            </div>

            <div className="profile-lower-grid">
              <article className="profile-panel">
                <div className="profile-detail-heading">
                  <Code2 size={17} />
                  <span>EARLIER TECHNICAL FOUNDATION</span>
                </div>
                <div className="profile-skill-groups">
                  <div>
                    <strong>Programming languages</strong>
                    <p>HTML · CSS · JavaScript · C · C++ · Java</p>
                  </div>
                  <div>
                    <strong>Web technologies</strong>
                    <p>React.js · Express.js · Node.js · MongoDB · Bootstrap</p>
                  </div>
                  <div>
                    <strong>Additional skills</strong>
                    <p>
                      Responsive web design · API integration · Git · RESTful
                      services
                    </p>
                  </div>
                </div>
              </article>
              <article className="profile-panel">
                <div className="profile-detail-heading">
                  <BookOpen size={17} />
                  <span>PERSONAL INTERESTS</span>
                </div>
                <div className="interest-list">
                  <span>
                    <BookOpen size={14} /> Book reading
                  </span>
                  <span>
                    <Languages size={14} /> Hindi & English
                  </span>
                  <span>
                    <Camera size={14} /> Photography
                  </span>
                  <span>
                    <Sparkles size={14} /> Listening to music
                  </span>
                </div>
              </article>
            </div>
          </section>

          <section className="content-section" id="expertise">
            <div className="section-heading">
              <div>
                <div className="eyebrow">02 / CAPABILITIES</div>
                <h2>Where I create value.</h2>
              </div>
              <span className="section-caption">Connected disciplines</span>
            </div>
            <div className="capability-grid">
              <article className="capability-card">
                <div className="capability-icon">
                  <Layers3 size={19} />
                </div>
                <span className="card-index">CAPABILITY / 01</span>
                <h3>ERP & Frappe</h3>
                <p>
                  Implementation, customization, DocTypes, workflows,
                  permissions, reports and application architecture.
                </p>
                <div className="tag-list">
                  <span>ERPNext</span>
                  <span>Frappe</span>
                  <span>HRMS</span>
                </div>
              </article>
              <article className="capability-card">
                <div className="capability-icon">
                  <Code2 size={19} />
                </div>
                <span className="card-index">CAPABILITY / 02</span>
                <h3>Software engineering</h3>
                <p>
                  Backend logic, frontend behavior, API integrations and
                  reusable application components.
                </p>
                <div className="tag-list">
                  <span>Python</span>
                  <span>JavaScript</span>
                  <span>REST APIs</span>
                </div>
              </article>
              <article className="capability-card">
                <div className="capability-icon">
                  <Workflow size={19} />
                </div>
                <span className="card-index">CAPABILITY / 03</span>
                <h3>Business automation</h3>
                <p>
                  Attendance, payroll, approvals and operational workflows
                  shaped around real business rules.
                </p>
                <div className="tag-list">
                  <span>Automation</span>
                  <span>Payroll</span>
                  <span>Operations</span>
                </div>
              </article>
              <article className="capability-card">
                <div className="capability-icon">
                  <Terminal size={19} />
                </div>
                <span className="card-index">CAPABILITY / 04</span>
                <h3>Delivery & infrastructure</h3>
                <p>
                  Linux environments, multi-bench deployments, version
                  management and CI/CD practices.
                </p>
                <div className="tag-list">
                  <span>Linux</span>
                  <span>Git</span>
                  <span>Nginx</span>
                </div>
              </article>
            </div>
          </section>

          <section className="content-section" id="operations">
            <div className="section-heading">
              <div>
                <div className="eyebrow">03 / BUSINESS CONTEXT</div>
                <h2>Technology meets operations.</h2>
              </div>
              <span className="section-caption">
                Beyond the application layer
              </span>
            </div>
            <div className="capability-grid">
              <article className="capability-card">
                <div className="capability-icon">
                  <Factory size={19} />
                </div>
                <span className="card-index">OPERATIONS / 01</span>
                <h3>Manufacturing context</h3>
                <p>
                  Understanding how production, inventory, procurement, quality
                  and dispatch processes connect across an operating business.
                </p>
                <div className="tag-list">
                  <span>Production</span>
                  <span>Inventory</span>
                  <span>Procurement</span>
                </div>
              </article>
              <article className="capability-card">
                <div className="capability-icon">
                  <Workflow size={19} />
                </div>
                <span className="card-index">OPERATIONS / 02</span>
                <h3>Process design</h3>
                <p>
                  Mapping how work moves between people and departments, then
                  translating those rules into structured workflows.
                </p>
                <div className="tag-list">
                  <span>Workflows</span>
                  <span>Approvals</span>
                  <span>Controls</span>
                </div>
              </article>
              <article className="capability-card">
                <div className="capability-icon">
                  <ActivityIcon />
                </div>
                <span className="card-index">OPERATIONS / 03</span>
                <h3>Operational visibility</h3>
                <p>
                  Bringing business information into consistent records, reports
                  and decision-support processes.
                </p>
                <div className="tag-list">
                  <span>Reporting</span>
                  <span>Data quality</span>
                  <span>Traceability</span>
                </div>
              </article>
              <article className="capability-card">
                <div className="capability-icon">
                  <ShieldCheck size={19} />
                </div>
                <span className="card-index">OPERATIONS / 04</span>
                <h3>Governance & reliability</h3>
                <p>
                  Designing clear permissions, approvals and repeatable
                  processes that support accountability.
                </p>
                <div className="tag-list">
                  <span>Permissions</span>
                  <span>Auditability</span>
                  <span>Consistency</span>
                </div>
              </article>
            </div>
            <div className="journey-note">
              <CircleHelp size={15} /> These describe the business and
              operational domains I work with; they are not claims of a specific
              client deployment.
            </div>
          </section>

          <section className="content-section" id="experience">
            <div className="section-heading">
              <div>
                <div className="eyebrow">04 / PROFESSIONAL JOURNEY</div>
                <h2>
                  Nearly three years of
                  <br />
                  <span>building business systems.</span>
                </h2>
              </div>
              <span className="section-caption">
                Implementation · customization · product development
              </span>
            </div>
            <div className="about-copy journey-intro">
              <p className="lead-copy">
                Since May 2024, I have been working at Opticode Technologies
                Pvt. Ltd. as the founding project member for its ERPNext
                implementation initiative. I helped establish the implementation
                workstream and continue to contribute across functional
                discovery, technical delivery, team coordination and engineering
                operations.
              </p>
              <p>
                I gather requirements from stakeholders, discuss business
                terminology and standard processes with Chartered Accountants,
                consult the CTO when needed, translate requirements into
                technical tasks, and coordinate implementation with a junior
                developer. I also support team growth, manage development and
                deployment infrastructure, and maintain delivery practices such
                as unit testing, CI/CD and pull-request reviews.
              </p>
            </div>
            <article className="experience-card">
              <div className="experience-card-top">
                <div>
                  <span className="card-index">
                    CURRENT EXPERIENCE / MAY 2024 — PRESENT
                  </span>
                  <h3>Opticode Technologies Pvt. Ltd.</h3>
                  <p className="experience-role">
                    ERPNext Implementation · Founding Project Member
                  </p>
                </div>
                <span className="status-pill">
                  <i /> Present
                </span>
              </div>
              <p className="experience-summary">
                Joined the ERPNext initiative as its first project team member
                and helped establish the implementation workstream alongside the
                wider technology team.
              </p>
              <div className="experience-responsibility-grid">
                <div>
                  <strong>Functional discovery & solution planning</strong>
                  <p>
                    Gather business requirements, clarify workflows and
                    terminology with Chartered Accountants, align on standard
                    business processes and consult the CTO on technical or
                    architectural decisions.
                  </p>
                </div>
                <div>
                  <strong>Team coordination</strong>
                  <p>
                    Break requirements into development tasks, coordinate
                    delivery with a junior developer, review progress and
                    contribute to hiring and team expansion.
                  </p>
                </div>
                <div>
                  <strong>Infrastructure & deployments</strong>
                  <p>
                    Manage ERPNext development environments, create benches and
                    sites, coordinate code merges and deploy updated
                    applications across environments.
                  </p>
                </div>
                <div>
                  <strong>Engineering quality & delivery</strong>
                  <p>
                    Introduced and implemented unit testing, CI/CD workflows and
                    pull-request reviews to improve code quality, consistency
                    and release discipline.
                  </p>
                </div>
              </div>
              <div className="tag-list">
                <span>ERPNext</span>
                <span>Frappe</span>
                <span>Team coordination</span>
                <span>Infrastructure</span>
                <span>CI/CD</span>
                <span>Code reviews</span>
              </div>
            </article>
            <div className="process-grid journey-grid">
              <article className="process-card">
                <span>01</span>
                <h3>ERP implementation</h3>
                <p>
                  Work across HRMS, CRM, Selling, Accounting, Stock, Projects,
                  Assets and Buying, adapting standard ERPNext behavior to
                  organization-specific requirements.
                </p>
              </article>
              <article className="process-card">
                <span>02</span>
                <h3>Business workflow engineering</h3>
                <p>
                  Build attendance rules, payroll calculations, sales document
                  flows, warehouse controls, approvals, supplier settlements and
                  promotional pricing.
                </p>
              </article>
              <article className="process-card">
                <span>03</span>
                <h3>Independent applications</h3>
                <p>
                  Develop connectors and utilities for Tally, biometric
                  attendance, E-Invoice, E-Way Bill and digitally signed PDF
                  workflows.
                </p>
              </article>
              <article className="process-card">
                <span>04</span>
                <h3>Reusable architecture</h3>
                <p>
                  Move common business logic into a centralized core so client
                  applications can reuse and extend it without repeating the
                  same implementation.
                </p>
              </article>
            </div>
            <div className="journey-note">
              <CircleHelp size={15} /> Client and customer names are
              intentionally omitted. The case studies describe anonymized work
              and technical contributions.
            </div>
          </section>

          <section className="content-section" id="projects">
            <div className="section-heading">
              <div>
                <div className="eyebrow">05 / SELECTED WORK</div>
                <h2>Projects & implementations.</h2>
              </div>
              <span className="section-caption">
                Explore the engineering details <ArrowDownRight size={14} />
              </span>
            </div>
            <div className="journey-note">
              <CircleHelp size={15} /> Case studies are grouped by
              implementation area. Status labels distinguish implemented work,
              applications developed and workstreams still progressing.
            </div>
            <div className="project-toolbar">
              <div className="filter-tabs">
                {[
                  "All",
                  "ERP & HRMS",
                  "Automation",
                  "Product Engineering",
                  "Integrations",
                  "DevOps",
                ].map((category) => (
                  <button
                    key={category}
                    onClick={() => setFilter(category)}
                    className={filter === category ? "selected" : ""}
                  >
                    {category}
                  </button>
                ))}
              </div>
              <span className="result-count">
                {filteredProjects.length.toString().padStart(2, "0")} RECORDS
              </span>
            </div>
            <div className="project-list">
              {filteredProjects.map((project) => (
                <button
                  className="project-row"
                  key={project.id}
                  onClick={() => setSelected(project)}
                >
                  <div className="project-number">{project.number}</div>
                  <div className="project-main">
                    <span className="project-category">{project.category}</span>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                    <div className="project-stack">
                      {project.stack.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>
                  <div className="project-status">
                    <span className="status-pill">
                      <i /> {project.status}
                    </span>
                    <span className="project-open">
                      Open case study <ArrowUpRight size={15} />
                    </span>
                  </div>
                </button>
              ))}
              {filteredProjects.length === 0 && (
                <div className="empty-state">
                  No matching project records. Try another search or category.
                </div>
              )}
            </div>
          </section>

          <section className="content-section" id="stack">
            <div className="section-heading">
              <div>
                <div className="eyebrow">06 / TOOLKIT</div>
                <h2>Technology I work with.</h2>
              </div>
              <span className="section-caption">
                Tools are means, not the outcome
              </span>
            </div>
            <div className="stack-table">
              <div className="stack-row stack-head">
                <span>DOMAIN</span>
                <span>TECHNOLOGIES</span>
                <span>CONTEXT</span>
              </div>
              <div className="stack-row">
                <strong>ERP platform</strong>
                <div className="stack-items">
                  <span>ERPNext</span>
                  <span>Frappe Framework</span>
                  <span>HRMS</span>
                </div>
                <small>Business applications</small>
              </div>
              <div className="stack-row">
                <strong>Development</strong>
                <div className="stack-items">
                  <span>Python</span>
                  <span>JavaScript</span>
                  <span>TypeScript</span>
                  <span>HTML / CSS</span>
                  <span>C</span>
                  <span>C++</span>
                  <span>Java</span>
                </div>
                <small>Application logic & programming foundation</small>
              </div>
              <div className="stack-row">
                <strong>Full-stack web</strong>
                <div className="stack-items">
                  <span>React.js</span>
                  <span>Node.js</span>
                  <span>Express.js</span>
                  <span>MongoDB</span>
                  <span>Bootstrap</span>
                </div>
                <small>MERN stack & responsive interfaces</small>
              </div>
              <div className="stack-row">
                <strong>Data & integration</strong>
                <div className="stack-items">
                  <span>MariaDB</span>
                  <span>MongoDB</span>
                  <span>REST APIs</span>
                  <span>JSON</span>
                  <span>XML</span>
                </div>
                <small>Data & connectivity</small>
              </div>
              <div className="stack-row">
                <strong>Infrastructure</strong>
                <div className="stack-items">
                  <span>Ubuntu</span>
                  <span>Linux</span>
                  <span>Nginx</span>
                  <span>Redis</span>
                  <span>Git</span>
                  <span>GitHub</span>
                </div>
                <small>Servers, environments, version control & delivery</small>
              </div>
              <div className="stack-row">
                <strong>Quality & delivery</strong>
                <div className="stack-items">
                  <span>Unit testing</span>
                  <span>pytest</span>
                  <span>ruff</span>
                  <span>CI/CD</span>
                  <span>Pull-request reviews</span>
                </div>
                <small>Automated checks, review & release discipline</small>
              </div>
            </div>
          </section>

          <section className="contact-area" id="contact">
            {/* PODES AI ASSISTANT */}
            <article className="podes-card">
              {/* LEFT: INTRODUCTION */}
              <div className="podes-card-content">
                <div className="eyebrow">
                  <Sparkles size={13} />
                  PERSONAL AI ASSISTANT
                </div>

                <h2>
                  Meet <span>Podes.</span>
                </h2>

                <p>
                  An AI-powered assistant that helps you explore my professional
                  journey, technical expertise, projects and development
                  experience.
                </p>
              </div>

              {/* CENTER: BACKGROUND WORDMARK */}
              <div className="podes-visual" aria-hidden="true">
                <div className="podes-wordmark">
                  <span className="podes-name">
                    PODES<span>.</span>
                  </span>
                </div>
              </div>

              {/* RIGHT: ACTION */}
              <div className="podes-action">
                <a
                  href="https://t.me/panditofcodes_bot"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="podes-button"
                >
                  Explore Podes AI Assistant
                  <ArrowUpRight size={16} />
                </a>

                <span className="podes-owner-label">PIYUSH'S AI ASSISTANT</span>
              </div>
            </article>

            {/* PERSONAL CONTACT */}
            <div className="contact-panel">
              <div className="contact-intro">
                <div className="eyebrow">07 / CONTACT</div>

                <h2>
                  Have a meaningful
                  <br />
                  problem to solve?
                </h2>

                <p>
                  I’m interested in thoughtful conversations around ERP,
                  software engineering, business automation and operational
                  technology.
                </p>
              </div>

              <div className="contact-actions">
                <a
                  className="button-primary"
                  href="mailto:piyushshukla_@outlook.com"
                >
                  Email Piyush
                  <ArrowUpRight size={16} />
                </a>

                <a className="contact-link" href="tel:+919161741999">
                  <Phone size={15} />
                  <span>+91 91617 41999</span>
                </a>

                <a
                  className="contact-link"
                  href="mailto:piyushshukla_@outlook.com"
                >
                  <Mail size={15} />
                  <span>piyushshukla_@outlook.com</span>
                </a>

                <a
                  className="contact-link"
                  href="https://t.me/panditofcodes"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ArrowUpRight size={15} />
                  <span>Telegram · @panditofcodes</span>
                </a>

                <span className="contact-note">
                  Kanpur, India · PANDITOFCODES
                </span>
              </div>

              <div className="contact-decoration">
                LET’S
                <br />
                BUILD<span>.</span>
              </div>
            </div>
          </section>

          <footer className="page-footer">
            <span>© 2026 PIYUSH / WORKSPACE · PANDITOFCODES</span>
            <span>
              DESIGNED AROUND SYSTEMS THINKING{" "}
              <span className="footer-dot">●</span>
            </span>
            <a
              href="#overview"
              onClick={(event) => {
                event.preventDefault();
                go("overview");
              }}
            >
              BACK TO TOP ↑
            </a>
          </footer>
        </div>
      </section>

      {summaryOpen && (
        <div
          className="modal-backdrop summary-backdrop"
          onClick={() => setSummaryOpen(false)}
        >
          <article
            className="project-modal journey-summary-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="journey-summary-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-top">
              <div>
                <span className="eyebrow">
                  <Sparkles size={12} /> PERSONAL BRIEF / PANDITOFCODES
                </span>
                <h2 id="journey-summary-title">
                  A journey through systems, people & engineering.
                </h2>
              </div>
              <IconButton
                label="Close journey summary"
                onClick={() => setSummaryOpen(false)}
              >
                <X size={18} />
              </IconButton>
            </div>
            <div className="summary-chat-meta">
              <span className="summary-live-dot" /> GENERATED PROFILE SUMMARY{" "}
              <span>·</span> READ TIME ~2 MIN
            </div>
            <div className="summary-response">
              <div className="summary-avatar">P</div>
              <div className="summary-response-body">
                <div className="summary-response-label">
                  PANDITOFCODES <span>· PROFESSIONAL SUMMARY</span>
                </div>
                <p>
                  {journeySummary.slice(0, summaryLength)}
                  {summaryLength < journeySummary.length && (
                    <span className="typing-cursor" aria-label="Typing" />
                  )}
                </p>
              </div>
            </div>
            <div className="summary-modal-footer">
              <span>
                {summaryLength < journeySummary.length
                  ? "Preparing your professional story…"
                  : "End of summary · All client identities remain confidential."}
              </span>
              <a
                className="button-primary"
                href="/piyush-shukla-resume.pdf"
                download
              >
                Download Resume <FileText size={14} />
              </a>
            </div>
          </article>
        </div>
      )}

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <article
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-top">
              <span className="eyebrow">CASE STUDY / {selected.number}</span>
              <IconButton
                label="Close project details"
                onClick={() => setSelected(null)}
              >
                <X size={18} />
              </IconButton>
            </div>
            <span className="project-category">{selected.category}</span>
            <h2 id="project-title">{selected.title}</h2>
            <p className="modal-summary">{selected.summary}</p>
            <div className="modal-divider" />
            <h4>CONTEXT</h4>
            <p className="modal-summary">{selected.context}</p>
            <h4>ENGINEERING CONTRIBUTION</h4>
            <ul>
              {selected.details.map((detail, index) => (
                <li key={index}>{detail}</li>
              ))}
            </ul>
            <h4>KEY FOCUS</h4>
            <p className="modal-summary">{selected.focus}</p>
            <h4>TECHNOLOGY</h4>
            <div className="tag-list">
              {selected.stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <div className="modal-foot">
              <span className="status-pill">
                <i /> {selected.status}
              </span>
              <span className="modal-disclaimer">
                Anonymized working case study; no client-confidential details.
              </span>
            </div>
          </article>
        </div>
      )}
    </main>
  );
}

function ActivityIcon() {
  return <Workflow size={19} />;
}
