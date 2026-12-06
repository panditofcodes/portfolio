# P / WORKSPACE — Professional Portfolio

A responsive, dark SaaS-style personal portfolio built with Next.js, TypeScript, CSS and Lucide icons. It uses an ERP-inspired workspace layout, a collapsible desktop sidebar, mobile navigation, searchable case studies and a light/dark theme switch.

**Developer identity:** PANDITOFCODES  
**Portfolio identity:** P / WORKSPACE

## Content and confidentiality

The professional case studies are based only on the supplied three-year ERPNext implementation and application-development work summary. Client and organization names have been intentionally excluded. The portfolio describes the business problems, implementation areas and technical contributions without identifying customers.

The project register contains 12 anonymized case studies:
- ERPNext implementation across HRMS, CRM, Selling, Accounting, Projects and Assets
- Attendance rules, attendance-weighted payroll and biometric consolidation
- Product-based sales document series, department authorization and Lead-to-Customer conversion
- Project access controls and asset depreciation customization
- Document-based stock transfers, warehouse responsibility and Material Request approvals
- Post-Sale Discount Management and Promotional Discount Calculator
- Centralized attendance-to-payroll utility and Earned Leave validity
- ERPNext–Tally connector
- E-Invoice and E-Way Bill integration
- Digital PDF signing with API, FTP and desktop token workflows
- Reusable centralized ERPNext core application architecture

No client names, unsupported employment dates, fabricated performance metrics or unverified deployment claims are included. The public profile does not include postgraduate MCA information.

## Requirements

- Node.js 20.9+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm start
```

## Portfolio sections

- Professional overview and profile
- Education and working principles
- ERP, software engineering and automation capabilities
- Professional journey
- Searchable, filterable case studies with detailed dialogs
- Technology stack
- Contact section
- Downloadable professional resume PDF

## Before publishing

1. Replace placeholder contact details in `app/page.tsx` with the preferred public contact details.
2. Add verified LinkedIn and GitHub profile URLs if desired.
3. Confirm professional title and employment history before adding employer names or dates.
4. Review the anonymized case studies for confidentiality and accuracy.
5. Add measurable outcomes only when they can be substantiated.

## Project structure

```text
piyush-workspace/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── public/
│   └── piyush-shukla-professional-portfolio.pdf
├── package.json
└── package-lock.json
```

## Version 1.5.0

- Removed client-specific project entries and identifying company names.
- Rebuilt the project register around the 12 workstreams in the supplied professional work summary.
- Added PANDITOFCODES as a secondary developer identity while retaining P / WORKSPACE as the portfolio brand.
- Updated the portfolio PDF to match the anonymized positioning.


## Version 1.6.0

- Added verified professional experience at Opticode Technologies Pvt. Ltd. (May 2024–Present).
- Described the ERPNext initiative founding-member role, functional discovery, stakeholder coordination, developer task planning, infrastructure, deployments, unit testing, CI/CD and pull-request reviews.
- Expanded the technical toolkit with Redis and GitHub.
- Kept customer/client identities confidential and retained only anonymized case studies from the supplied work summary.
- Added PANDITOFCODES as the developer identity while retaining P / WORKSPACE as the portfolio brand.


## v1.7.5 — Profile and resume experience

- Replaced the portfolio PDF hero action with an interactive “Summarise my journey” modal. The modal types out a curated professional summary and includes a resume download action.
- Added a separate “Download Resume” action, backed by `public/piyush-shukla-resume.pdf`.
- Added the supplied professional portrait at `public/profile-photo.webp`, displayed in the hero section with a responsive crop.
- Removed the portfolio PDF from the primary public resources.
- Kept client/customer identities confidential in the summary and resume.

### Profile photo

The selected portrait is stored at `public/profile-photo.webp`. The page uses a responsive crop to fit the existing dark workspace design.


## Version 1.7.5

- Added the supplied professional portrait to the hero section as `public/profile-photo.webp`.
- Updated the photo asset reference and documented the final asset path.
- Kept the typed journey modal and downloadable resume as the primary profile actions.
\n\n## v1.7.5\n- Moved the portrait out of the hero so the headline, tagline and actions have more room.\n- Added the portrait to the About Me / Profile section beside the professional story.\n- Kept the hero visual as an abstract engineering motif.\n

### v1.7.5
- Replaced the hero orbit monogram with the ` <PANDIT/OF/CODES> ` developer wordmark, styled to fit the central badge.
