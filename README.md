# RTIForge — RTI/FOI Request Generator Platform

**Building Transparency Through Guided Right to Information Applications**

> *Research Question: Can we apply software testing concepts (coverage, latency, spec conformance) to measure government transparency?*

## 📋 Project Description

RTIForge is a web-based platform that simplifies the Right to Information (RTI) filing process for Indian citizens. It provides a step-by-step guided wizard to generate legally compliant RTI applications validated against the RTI Act, 2005.

**Novel Contribution:** This project applies Software Engineering (SE) quality metrics — specifically ISO/IEC 25010 Software Quality Model — to measure and visualize government transparency. Every RTI request is treated as a "test case" for government services, and response quality is measured using SE concepts:

- **Response Latency** → analogous to API latency
- **Completeness** → analogous to test coverage
- **Spec Conformance** → compliance with RTI Act 2005 sections

## ✨ Features

### 1. RTI Request Drafting Wizard
- Step-by-step guided form (4 steps: Applicant → Authority → Request → Generate)
- Rule-based validation against RTI Act 2005 (Sections 6, 7, 8, 19)
- Authority directory lookup with PIO details
- Auto-generated, legally formatted RTI application
- Download as text file ready for submission

### 2. Transparency Quality Dashboard
- SE quality metrics visualization (ISO/IEC 25010 mapping)
- Authority-wise quality scores (bar charts)
- Monthly quality trends (line charts)
- Multi-dimensional radar chart comparison
- Response latency analysis
- Authority transparency ranking table

### 3. Public Authority Directory
- Searchable database of public authorities
- Filter by category and state
- PIO contact details
- Compliance rate indicators

### 4. SE Quality Metrics Framework
- **Latency**: Days to receive RTI response (benchmark: ≤30 days per Section 7(1))
- **Completeness**: % of requested information provided (target: 100%)
- **Spec Conformance**: Compliance with RTI Act 2005 sections
- **Reliability**: Consistency of response quality across requests
- **Composite Quality Score**: Weighted combination of all metrics

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| **React 18** | Frontend framework |
| **TypeScript** | Type-safe development |
| **Vite** | Build tool & dev server |
| **Tailwind CSS** | Utility-first styling |
| **shadcn/ui** | UI component library |
| **Recharts** | Data visualization (charts) |
| **React Router** | Client-side routing |
| **Lucide React** | Icon library |

## 🚀 Steps to Run the Project

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation & Running

```bash
# 1. Clone the repository
git clone <repository-url>
cd <project-directory>

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open in browser
# Navigate to http://localhost:5173
```

### Build for Production

```bash
npm run build
npm run preview
```

### Run Tests

```bash
npm run test
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.tsx                 # Navigation bar with tab switching
│   ├── HeroSection.tsx            # Landing page hero & feature cards
│   ├── RTIDraftWizard.tsx         # 4-step RTI application wizard
│   ├── TransparencyDashboard.tsx  # SE quality metrics dashboard
│   ├── AuthorityDirectory.tsx     # Searchable authority directory
│   └── ui/                        # shadcn/ui components
├── data/
│   ├── authorities.ts             # Public authority database
│   └── metricsData.ts             # Transparency metrics & SE quality data
├── pages/
│   ├── Index.tsx                  # Main page with tab navigation
│   └── NotFound.tsx               # 404 page
├── hooks/                         # Custom React hooks
├── lib/                           # Utility functions
└── index.css                      # Design system (HSL color tokens)
```

## 📚 References

1. rtionline.gov.in — Government RTI Online Portal
2. Alaveteli (mysociety.org) — FOI platform used in 25+ countries
3. PubAdmin Institute 2025 — RTI Online limitations study
4. Singh & Karn 2012 — RTI accessibility research
5. ISO/IEC 25010 — Software Quality Model
6. Jaankari Call Centre Bihar — RTI assistance initiative
7. Accountability India 2023 — RTI utilization data
8. myScheme.gov.in — Government scheme matching portal

## 📄 License

This project is developed as part of an MS Research Programme.
# rti-app-v2
