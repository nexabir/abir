// System architecture and proof for each project.
// Every fact here comes from the project entry (approach, impact, tags, links).
// Do not add claims that the project cannot show.
export const projectArchitecture = {
  "marketing-erp-app": {
    status: "Live",
    architecture: [
      { layer: "Interface", tech: "Single-file HTML PWA", detail: "15 views for tasks, KPIs, monthly revenue, team chat and reports. Installs as a PWA." },
      { layer: "Data & Security", tech: "Supabase Auth, PostgreSQL, row-level security", detail: "5 roles. Each role sees and changes only the rows it should." },
      { layer: "Assistant", tech: "MAYA (rule-based, runs in the app)", detail: "Morning briefs, Word and PDF reading, policy answers and chat actions. It uses local arithmetic and text matching, not an LLM call." },
      { layer: "Build workflow", tech: "Claude Code, SKILL.md, plan and spec documents", detail: "The agent built small steps from a written plan, and each step was checked." }
    ],
    proof: [
      "Public source: github.com/abir2022/marketing-erp-app",
      "Live app: arl-marketing-management-system.vercel.app",
      "31,000 lines in one file, with skill file, plan documents and specs in the repo"
    ]
  },
  "drillab": {
    status: "Live",
    architecture: [
      { layer: "Interface", tech: "React + TypeScript", detail: "Public site, member portal, blog, gallery and an admin panel with 12 editors. Three.js robot hero on the home page." },
      { layer: "Data", tech: "Supabase + Drizzle schema and migrations", detail: "Members, programs, events, registrations and media." },
      { layer: "Server", tech: "9 Supabase Edge Functions", detail: "Sign-up approval, user management, CV download, media and RSS." },
      { layer: "Build workflow", tech: "Lovable", detail: "My first app built with an AI agent. I directed it through prompts and checked the result." }
    ],
    proof: [
      "Live app: drillab-red.vercel.app",
      "First app built with Lovable",
      "9 edge functions, 12 admin editors, sitemap, robots.txt and llms.txt"
    ]
  },
  "dpiex-student-forum": {
    status: "Live",
    architecture: [
      { layer: "Public pages", tech: "Web app", detail: "Forum pages for events, mentorship, the member directory and the history of Dinajpur Polytechnic Institute." },
      { layer: "Membership", tech: "Verified member profiles", detail: "Ex-students get a verified profile before they join the community." },
      { layer: "Community", tech: "Events, mentorship, directory", detail: "One place to reconnect, join events and mentor current students." }
    ],
    proof: [
      "Live at dpiexstudentforum.com",
      "Verified alumni network of Dinajpur Polytechnic Institute",
      "Events, mentorship and a member directory in one place"
    ]
  },
  "strategic-financial-dashboard": {
    status: "Live",
    architecture: [
      { layer: "Interface", tech: "Chart.js executive dashboard", detail: "One view for CFOs and group controllers." },
      { layer: "Data", tech: "Consolidated P&L, debt schedules and balance sheets", detail: "5 subsidiary balance sheets in one view." },
      { layer: "Analysis", tech: "EBITDA variance, working capital cycles, debt-to-equity", detail: "Variance decomposition across business units." }
    ],
    proof: [
      "Live app: strategic-financial-dashboard-pi.vercel.app",
      "Source: github.com/abir2022/strategic-financial-dashboard",
      "12+ hours of manual spreadsheet reconciliation removed per month"
    ]
  },
  "misaiagent": {
    status: "Live",
    architecture: [
      { layer: "Interface", tech: "React PWA", detail: "Ask questions in plain language about faculty and course records." },
      { layer: "Retrieval", tech: "Supabase PostgreSQL rows", detail: "Faculty rosters, courses and prerequisites as the only context for answers." },
      { layer: "AI model", tech: "Groq LLM via serverless edge functions", detail: "Strict context boundary prompts keep answers tied to the records." }
    ],
    proof: [
      "Live app: misaiagent.vercel.app",
      "Source: github.com/abir2022/misaiagent",
      "Grounded answers with a strict context limit; sub-600ms response time"
    ]
  },
  "price-elasticity-cockpit": {
    status: "Live",
    architecture: [
      { layer: "Interface", tech: "Interactive sliders + Chart.js", detail: "Revenue and volume tradeoff curves for price changes of ±30%." },
      { layer: "Model", tech: "Constant-elasticity and linear demand curves", detail: "Finds the unit elasticity point and the profit-maximizing price (P*)." },
      { layer: "Output", tech: "Scenario cockpit", detail: "Compare price, volume, revenue and profit in one view." }
    ],
    proof: [
      "Live app: price-elasticity-cockpit.vercel.app",
      "Source: github.com/abir2022/price-elasticity-cockpit",
      "Shows the exact unit elasticity point for a given demand curve"
    ]
  },
  "ops-flash-report": {
    status: "Live",
    architecture: [
      { layer: "Ingestion", tech: "Python ETL scripts", detail: "Loads data from 4 industrial telemetry sources." },
      { layer: "Data", tech: "Supabase PostgreSQL", detail: "Stores flash metrics for daily reporting." },
      { layer: "Delivery", tech: "Cloudflare Workers + React/Vite frontend", detail: "Sub-second flash metric views instead of 30-day retroactive reports." }
    ],
    proof: [
      "Source: github.com/abir2022/ops-flash-report",
      "Daily flash reports instead of 30-day reviews",
      "Downtime notification delay cut by 85% (project claim)"
    ]
  },
  "Rivers-of-Bangladesh": {
    status: "Live",
    architecture: [
      { layer: "Map", tech: "CesiumJS 3D globe in the browser", detail: "3D river viewing with no desktop GIS software." },
      { layer: "Spatial data", tech: "KML/KMZ layers", detail: "50+ major river basins, elevation topology and historical river paths." },
      { layer: "Community", tech: "React forum, blog, auth and admin dashboard (Supabase)", detail: "Field notes and water telemetry logs from users." }
    ],
    proof: [
      "Live app: rivers-of-bangladesh-six.vercel.app",
      "Source: github.com/abir2022/Rivers-of-Bangladesh",
      "50+ river basins with 3D elevation topology"
    ]
  },
  "Mrittika": {
    status: "Live",
    architecture: [
      { layer: "Content store", tech: "Structured JSON in the Git repo", detail: "Products, categories, blogs and site settings live in the repository." },
      { layer: "Admin", tech: "Local admin panel + GitHub API", detail: "Editors save changes as commits. No database server to attack." },
      { layer: "Delivery", tech: "Vercel CI/CD static builds", detail: "Each commit builds static HTML for the CDN." }
    ],
    proof: [
      "Live app: mrittika-six.vercel.app",
      "Source: github.com/abir2022/Mrittika",
      "100/100 Lighthouse score; zero database hosting"
    ]
  },
  "steel-price-intelligence-cockpit": {
    status: "Live",
    architecture: [
      { layer: "Interface", tech: "Single-file web cockpit + Chart.js", detail: "Scrap, rebar and billet price trends with volatility bands." },
      { layer: "Data", tech: "6 raw material indices", detail: "International and domestic benchmark spreads, inventory carry costs." },
      { layer: "Analysis", tech: "Rolling moving averages", detail: "Highlights high-risk buying zones from moving average divergence." }
    ],
    proof: [
      "Live app: steel-price-intelligence-cockpit.vercel.app",
      "Source: github.com/abir2022/steel-price-intelligence-cockpit",
      "6 raw material indices in one procurement index"
    ]
  },
  "revenue-leakage-auditor": {
    status: "Live",
    architecture: [
      { layer: "Data sources", tech: "Invoicing records, CRM contract entitlements, payment gateway transactions", detail: "Three records cross-checked against each other." },
      { layer: "Analysis", tech: "Unbilled milestone and expired discount rules", detail: "Finds gaps between what was billed and what was contracted." },
      { layer: "Interface", tech: "Multi-unit dashboard + Chart.js", detail: "Discrepancy clusters by business unit." }
    ],
    proof: [
      "Live app: revenue-leakage-auditor.vercel.app",
      "Source: github.com/abir2022/revenue-leakage-auditor",
      "Flagged $380K in unbilled milestones and expired discounts (project claim)"
    ]
  },
  "marketing-budget-control-tower": {
    status: "Live",
    architecture: [
      { layer: "Data", tech: "Committed vs actual ad spend per channel", detail: "Platform burn rates and annual plan variance." },
      { layer: "Alerts", tech: "Pacing thresholds", detail: "Daily alerts before monthly budget exhaustion." },
      { layer: "Interface", tech: "Executive control tower", detail: "8 regional marketing campaigns in one view." }
    ],
    proof: [
      "Live app: marketing-budget-control-tower.vercel.app",
      "Source: github.com/abir2022/marketing-budget-control-tower",
      "Vendor invoice approval cut from 7 days to 24 hours (project claim)"
    ]
  },
  "customer-insights-dashboard": {
    status: "Live",
    architecture: [
      { layer: "Scoring", tech: "RFM (Recency, Frequency, Monetary) + usage frequency", detail: "Assigns each B2B account to a cohort." },
      { layer: "Filters", tech: "Company size, ARR, engagement tier", detail: "Interactive filters across the account base." },
      { layer: "Interface", tech: "Chart.js dashboard", detail: "450+ accounts, churn risk tiers and expansion signals." }
    ],
    proof: [
      "Live app: customer-insights-dashboard-gold.vercel.app",
      "Source: github.com/abir2022/customer-insights-dashboard",
      "Top 15% of accounts drive 72% of margin (project finding)"
    ]
  },
  "business-recovery-dashboard": {
    status: "Live",
    architecture: [
      { layer: "Model", tech: "Break-even sensitivity analysis", detail: "Break-even volume under 3 cost reduction scenarios." },
      { layer: "Tracking", tech: "Overhead reduction and milestone monitoring", detail: "28 restructuring initiatives followed to cash flow recovery." },
      { layer: "Interface", tech: "Financial turnaround dashboard", detail: "Fixed-cost overhang and gross margin recovery in one view." }
    ],
    proof: [
      "Live app: business-recovery-dashboard.vercel.app",
      "Source: github.com/abir2022/business-recovery-dashboard",
      "Board-ready milestone verification"
    ]
  },
  "agro-marketing-analytics": {
    status: "Live",
    architecture: [
      { layer: "Data", tech: "Dealer sales velocity, regional share estimates, credit use", detail: "Field distribution across rural routes." },
      { layer: "Analysis", tech: "Seasonal harvest cycle vs replenishment", detail: "Connects farm cycles with product stock demand." },
      { layer: "Interface", tech: "Regional dashboard", detail: "12 priority agricultural districts." }
    ],
    proof: [
      "Live app: agro-marketing-analytics.vercel.app",
      "Source: github.com/abir2022/agro-marketing-analytics",
      "Under-penetrated dealer regions flagged with 30%+ expansion potential (project finding)"
    ]
  },
  "quarterly-marketing-review": {
    status: "Live",
    architecture: [
      { layer: "Data sources", tech: "Google Analytics, Meta Ads, CRM leads", detail: "Reach, pipeline and revenue data in one place." },
      { layer: "Metrics", tech: "MQL/SQL velocity, blended CAC, channel ROAS", detail: "Standard marketing efficiency numbers for leadership." },
      { layer: "Interface", tech: "Interactive presentation deck in the browser", detail: "Replaces 40 static slides." }
    ],
    proof: [
      "Live app: quarterly-marketing-review.vercel.app",
      "Source: github.com/abir2022/quarterly-marketing-review",
      "QBR deck preparation cut from 3 business days to instant generation (project claim)"
    ]
  },
  "campaign-tracker": {
    status: "Live",
    architecture: [
      { layer: "Tracking", tech: "Sprint burnup, risk heatmap, team capacity", detail: "14 concurrent engineering workstreams." },
      { layer: "Analysis", tech: "Milestone completion velocity", detail: "Surfaces critical path dependencies before release targets." },
      { layer: "Interface", tech: "Initiative command center", detail: "Blocker owners and timelines in one view." }
    ],
    proof: [
      "Live app: campaign-tracker-nine-alpha.vercel.app",
      "Source: github.com/abir2022/campaign-tracker",
      "96% on-time milestone delivery tracked (project claim)"
    ]
  },
  "field-officer-portal": {
    status: "Live",
    architecture: [
      { layer: "Data", tech: "Target vs achievement, territory visit compliance", detail: "60+ field sales representatives." },
      { layer: "Logic", tech: "Tier-based incentive scorecards", detail: "Quarterly commission calculated from tracked results." },
      { layer: "Interface", tech: "Performance review portal", detail: "Leaderboard, quotas and conversion rates." }
    ],
    proof: [
      "Live app: field-officer-portal.vercel.app",
      "Source: github.com/abir2022/field-officer-portal",
      "Visit compliance up 24% through transparent metrics (project claim)"
    ]
  },
  "Heart-Plus": {
    status: "Prototype",
    architecture: [
      { layer: "Edge compute", tech: "Cloudflare Workers", detail: "Runs the triage logic on the edge, without a dedicated GPU server." },
      { layer: "Data", tech: "Cloudflare D1 SQL + R2 object storage", detail: "Stores records and files per client." },
      { layer: "AI model", tech: "Cloudflare Workers AI", detail: "Processes ECG lead telemetry for preliminary triage." },
      { layer: "Interface", tech: "TypeScript + Vite", detail: "Visual ECG rhythm telemetry for clinical review." }
    ],
    proof: [
      "Live prototype: heart-plus-nine.vercel.app",
      "Source: github.com/abir2022/Heart-Plus",
      "Edge-first prototype with zero-trust client data isolation"
    ]
  },
  "ignite-lab": {
    status: "In Development",
    architecture: [
      { layer: "Interface", tech: "React + Vite + Tailwind CSS", detail: "Training portal with courses, live sessions and a student dashboard." },
      { layer: "3D module", tech: "Interactive 3D drill-lab in the browser", detail: "Virtual maintenance drills with no installation on student devices." },
      { layer: "Accounts & data", tech: "Supabase", detail: "Role-based accounts for teachers and students, progress and grading." },
      { layer: "Modules", tech: "Courses, live sessions, drill-lab, grading", detail: "One platform for vocational training. Still in development." }
    ],
    proof: [
      "Status: in development",
      "Source: github.com/abir2022/ignite-lab",
      "Runs in a standard browser with zero installation"
    ]
  },
  "nexabir-services": {
    status: "Source on GitHub",
    architecture: [
      { layer: "Interface", tech: "React + Vite", detail: "Service catalogue, cart, checkout and client dashboard." },
      { layer: "Data", tech: "Supabase", detail: "Orders and delivery milestones with status tracking." },
      { layer: "Payments", tech: "Stripe / payment routing", detail: "Checkout for tiered service offerings." },
      { layer: "Hosting", tech: "Netlify", detail: "Static front-end delivery." }
    ],
    proof: [
      "Source: github.com/abir2022/nexabir-services",
      "Self-service onboarding and intake brief collection",
      "Client milestone tracking from agreement to delivery"
    ]
  },
  "nexabir-productivity": {
    status: "Live",
    architecture: [
      { layer: "Storage", tech: "Local-first indexed storage", detail: "Data stays on the device and works offline." },
      { layer: "Interface", tech: "Installable React PWA", detail: "Tasks, Eisenhower matrix, habits and focus analytics." },
      { layer: "Delivery", tech: "Vercel", detail: "Static PWA build." }
    ],
    proof: [
      "Live app: nexabir-productivity.vercel.app",
      "Source: github.com/abir2022/nexabir-productivity",
      "Works 100% offline and installs on desktop and mobile"
    ]
  },
  "nexabir-demo": {
    status: "Live",
    architecture: [
      { layer: "Interface", tech: "Responsive multi-viewport layouts", detail: "Desktop, tablet and mobile views with dark/light theme." },
      { layer: "Content", tech: "Interactive dashboard telemetry demo", detail: "Standalone product showcase." },
      { layer: "Hosting", tech: "GitHub Pages", detail: "Static delivery from the repository." }
    ],
    proof: [
      "Live demo: abir2022.github.io/nexabir-demo",
      "Source: github.com/abir2022/nexabir-demo",
      "Interactive viewport switching for desktop, tablet and mobile"
    ]
  },
  "Excel-Student-Performance-EDA": {
    status: "Source on GitHub",
    architecture: [
      { layer: "Data", tech: "200 student records, 4 predictors", detail: "Study hours, attendance, previous scores and final exam score." },
      { layer: "Analysis", tech: "Python (Pandas, Statsmodels) + Excel", detail: "Correlation and multi-variable linear regression." },
      { layer: "Output", tech: "Regression model and thresholds", detail: "Study hours correlate 0.78 with exam score; model explains 84% of variance." }
    ],
    proof: [
      "Source: github.com/abir2022/Excel-Student-Performance-EDA",
      "R² = 0.84 on 200 student records",
      "Early intervention thresholds for academic probation"
    ]
  },
  "zomato-restaurant-eda": {
    status: "Source on GitHub",
    architecture: [
      { layer: "Data", tech: "9,551 Zomato restaurant listings", detail: "Pricing, delivery availability and rating distributions." },
      { layer: "Tools", tech: "Python, Pandas, Seaborn", detail: "Exploratory data analysis and geospatial comparison." },
      { layer: "Findings", tech: "Aggregation bias check", detail: "22.5% of listings are unrated; country averages hide regional gaps (Simpson's paradox)." }
    ],
    proof: [
      "Source: github.com/abir2022/zomato-restaurant-eda",
      "22.5% of listings have no rating (2,139 in India)",
      "Shows why unweighted country averages mislead"
    ]
  },
  "fast-food-sales-analysis": {
    status: "Source on GitHub",
    architecture: [
      { layer: "Data", tech: "1,000 order transactions", detail: "Menu items, hourly order times and payment records." },
      { layer: "Analysis", tech: "Python, Pandas", detail: "Pareto revenue concentration, peak-hour surges and payment gaps." },
      { layer: "Findings", tech: "Revenue and risk report", detail: "Top 3 items carry 64.6% of revenue; 11.6% of orders have no payment record." }
    ],
    proof: [
      "Source: github.com/abir2022/fast-food-sales-analysis",
      "64.6% revenue concentration in 3 menu items",
      "11.6% of orders missing payment records"
    ]
  }
};

// The flagship apps shown in the Spotlight view, in this order.
export const flagshipOrder = [
  "marketing-erp-app",
  "drillab",
  "dpiex-student-forum",
  "ignite-lab"
];
