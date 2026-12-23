import {
  About,
  BackToTop,
  Blog,
  Gallery,
  Home,
  Newsletter,
  Person,
  Social,
  Work,
  Search,
  Footer,
} from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Tahirim",
  lastName: "Mulla",
  name: "Mohammed Tahirim Mulla",
  role: "Data Analyst",
  avatar: "/images/avatar.jpg",
  email: "tahreemmulla1@gmail.com",
  location: "Asia/Kolkata", // Drives accurate live IST clock; displayed as Belagavi, Karnataka
  languages: ["Open to Relocate"],
  locale: "en",
};

const newsletter: Newsletter = {
  display: false,
  title: <>Analytics Notes by {person.firstName}</>,
  description: <>Practical write-ups on SQL, Python pipelines, Power BI modeling, and KPI design.</>,
};

const backToTop: BackToTop = {
  label: "Back to top",
};

const search: Search = {
  label: "Search",
  sections: {
    pages: "Pages",
    actions: "Actions",
    links: "Links",
  },
  actions: {
    theme: "Switch light or dark theme",
    copyEmail: "Copy email address",
    emailCopied: "Email address copied.",
    rss: "RSS feed",
  },
};

const social: Social = [
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/mohammed-tahirim-mulla",
    essential: true,
  },
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/Tahreem-123-star",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
  {
    name: "Phone",
    icon: "phone",
    link: "tel:+917483589800",
    essential: true,
  },
];

const footer: Footer = {
  variant: "columns",
  localTime: true,
  pages: { display: true, title: "Pages" },
  connect: { display: true, title: "Connect" },
  columns: [
    {
      title: "Featured Case Studies",
      links: [
        {
          label: "Global Airbnb Dashboard",
          href: "/work/global-airbnb-performance-dashboard",
        },
        {
          label: "Tata 1mg SQL Analytics",
          href: "/work/tata-1mg-healthcare-sql-analytics",
        },
        {
          label: "Customer Shopping Behavior",
          href: "/work/customer-shopping-behavior-analysis",
        },
        {
          label: "Smart Lab Assistant",
          href: "/work/smart-lab-assistant-library",
        },
      ],
    },
  ],
};

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name} – Data Analyst Portfolio`,
  description:
    "Entry-level Data Analyst specializing in Python, SQL (MySQL), Power BI, and Microsoft Excel. Portfolio showcasing end-to-end analytics pipelines, relational SQL case studies, and interactive KPI dashboards.",
  headline: <>Turning raw operational data into clear decisions</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Airbnb BI</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured case study
        </Text>
      </Row>
    ),
    href: "/work/global-airbnb-performance-dashboard",
  },
  subline: (
    <>
      I&apos;m {person.firstName}, an entry-level{" "}
      <Text as="span" className="font-xl" weight="strong">
        Data Analyst
      </Text>{" "}
      working with Python, SQL (MySQL), Power BI, and Excel to clean datasets, uncover patterns,
      and build interactive KPI dashboards.
    </>
  ),
  availability: "Open to Data Analyst roles",
  ticker: [
    "Python & Pandas",
    "SQL & MySQL",
    "Power BI Dashboards",
    "Microsoft Excel",
    "Data Modeling",
    "Exploratory Data Analysis",
    "KPI Reporting",
    "Root Cause Analysis",
  ],
  contact: {
    title: "Hiring a Data Analyst?",
    description:
      "I'm based in Belagavi, Karnataka and open to relocate across India or work remotely. Let's talk about dashboards, SQL, or your analytics team.",
    links: ["Email", "LinkedIn", "GitHub", "Phone"],
  },
  galleryMarquee: {
    title: "Visuals & Credentials",
    linkLabel: "Open gallery",
  },
  featuredPosts: {
    title: "Analytics Notes",
    linkLabel: "All notes",
  },
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Resume and background of ${person.name}, Entry-level Data Analyst from Belagavi, Karnataka (Open to Relocate).`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: `mailto:${person.email}?subject=Data%20Analyst%20Opportunity%20%E2%80%93%20Mohammed%20Tahirim%20Mulla`,
  },
  intro: {
    display: true,
    title: "Summary",
    description: (
      <Text as="p" textVariant="body-default-l" onBackground="neutral-medium">
        Entry-level Data Analyst with hands-on internship and project experience in{" "}
        <Text as="strong" weight="strong" onBackground="neutral-strong">
          Python, SQL (MySQL), Power BI, and Microsoft Excel
        </Text>
        . Skilled in data cleaning, exploratory data analysis (EDA), relational querying, data
        modeling, and interactive KPI dashboards to support data-driven business decisions. Holds a
        B.E. in Electronics and Communication Engineering from Maratha Mandal Engineering College,
        Belagavi.
      </Text>
    ),
  },
  work: {
    display: true,
    title: "Experience",
    experiences: [
      {
        company: "Rooman Technologies Pvt. Ltd.",
        timeframe: "May 2026 – July 2026",
        role: "Data Analytics Intern · Remote",
        achievements: [
          <>
            Cleaned and preprocessed raw multi-column datasets using Python (Pandas, NumPy) to
            resolve missing values, duplicates, and formatting inconsistencies prior to analysis.
          </>,
          <>
            Wrote structured SQL/MySQL queries to extract, filter, aggregate, and validate
            operational records for recurring reporting.
          </>,
          <>
            Built interactive Power BI dashboards and Excel/Matplotlib visuals (KPI cards, slicers,
            Pivot Tables) to surface category trends and support root-cause review.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Education",
    institutions: [
      {
        name: "Maratha Mandal Engineering College, Belagavi",
        description: (
          <span>
            Bachelor of Engineering in Electronics &amp; Communication ·{" "}
            <strong>CGPA: 7.30</strong>
          </span>
        ),
      },
      {
        name: "B. Shankaranand Science College, Kudachi",
        description: (
          <span>
            Pre-University Course (PUC – Science) · <strong>Percentage: 78.33%</strong>
          </span>
        ),
      },
      {
        name: "Govt. Urdu High School, Kudachi",
        description: (
          <span>
            Secondary School Leaving Certificate (SSLC) · <strong>Percentage: 78.72%</strong>
          </span>
        ),
      },
    ],
  },
  technical: {
    display: true,
    title: "Technical Skills",
    skills: [
      {
        title: "Programming & Databases",
        description: (
          <>
            Writing clean analytical scripts and structured relational queries using Joins, CTEs,
            Subqueries, Window Functions, and Aggregations.
          </>
        ),
        tags: [
          { name: "Python", icon: "python" },
          { name: "SQL", icon: "database" },
          { name: "MySQL", icon: "mysql" },
          { name: "PostgreSQL", icon: "postgresql" },
        ],
        images: [],
      },
      {
        title: "Data Analysis & Statistics",
        description: (
          <>
            Data Cleaning, Data Wrangling, Exploratory Data Analysis (EDA), Feature Engineering,
            and Descriptive Statistics.
          </>
        ),
        tags: [
          { name: "Pandas", icon: "pandas" },
          { name: "NumPy", icon: "numpy" },
          { name: "Matplotlib", icon: "chart" },
          { name: "Seaborn", icon: "chart" },
        ],
        images: [],
      },
      {
        title: "BI & Microsoft Excel",
        description: (
          <>
            Power BI (Data Modeling, Power Query, Bookmarks, Conditional Formatting, KPI
            Dashboards) and Excel (Pivot Tables, Power Query, Power Pivot, XLOOKUP/VLOOKUP, Data
            Validation).
          </>
        ),
        tags: [
          { name: "Power BI", icon: "chart" },
          { name: "Microsoft Excel", icon: "table" },
          { name: "Power Query", icon: "database" },
          { name: "Data Modeling", icon: "grid" },
        ],
        images: [],
      },
      {
        title: "Analytics & Reporting",
        description: (
          <>
            Ad-Hoc Analysis, KPI Tracking, Customer Segmentation, Trend &amp; YoY Analysis, Root
            Cause Analysis, and Data Storytelling.
          </>
        ),
        tags: [
          { name: "KPI Tracking", icon: "chart" },
          { name: "Segmentation", icon: "person" },
          { name: "YoY & Trend Analysis", icon: "sparkle" },
          { name: "Root Cause Analysis", icon: "eye" },
        ],
        images: [],
      },
      {
        title: "Developer Tools & AI",
        description: (
          <>
            Reproducible notebooks, version-controlled analytics projects, and API-backed
            automation.
          </>
        ),
        tags: [
          { name: "Jupyter Notebook", icon: "jupyter" },
          { name: "Google Colab", icon: "colab" },
          { name: "VS Code", icon: "code" },
          { name: "Git", icon: "git" },
          { name: "GitHub", icon: "github" },
          { name: "OpenAI API", icon: "openai" },
        ],
        images: [],
      },
    ],
  },
  certifications: {
    display: true,
    title: "Certifications",
    items: [
      {
        title: "Data Analytics Job Simulation",
        issuer: "Deloitte · Forage",
        year: "Aug 2025",
        detail: "Practical tasks in data analysis and forensic technology.",
      },
      {
        title: "AI & Cloud Certifications",
        issuer: "IBM SkillsBuild",
        year: "2025",
        detail: "Applied foundations in artificial intelligence and cloud concepts.",
      },
      {
        title: "Introduction to Generative AI",
        issuer: "Google Cloud & Simplilearn",
        year: "Mar 2025",
        detail: "Core generative AI architectures, use cases, and responsible workflows.",
      },
      {
        title: "Machine Learning Workshop",
        issuer: "upGrad & MMEC",
        year: "2023",
        detail: "Hands-on training workshop held at Maratha Mandal Engineering College, Belagavi.",
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Notes",
  title: "Notes on SQL, BI, and data quality...",
  description: `Analytical write-ups and lessons from real projects by ${person.name}.`,
  mobileToc: {
    title: "On this page",
  },
  resumeReading: {
    prompt: "Pick up where you left off?",
    action: "Continue",
  },
  quoteShare: {
    toolbar: "Share quote",
    shareOn: (platform) => `Share quote on ${platform}`,
    copy: "Copy quote",
    copied: "Quote copied to clipboard",
    copyFailed: "Couldn't copy the quote",
    hint: "Quote selected. Press Tab to share it.",
  },
  tagFilter: {
    all: "All",
    label: "Filter notes by topic",
    results: (count, tag) => `${count} ${count === 1 ? "note" : "notes"} about ${tag}`,
  },
  postMeta: {
    updated: "Updated",
    readingTime: (minutes) => `${minutes} min read`,
  },
  viewCounts: {
    reads: (formatted, count) => `${formatted} ${count === 1 ? "read" : "reads"}`,
  },
  likes: {
    label: (count, kind) => `Like this ${kind}, ${count} ${count === 1 ? "like" : "likes"}`,
  },
  imageZoom: {
    open: (alt) => (alt ? `View larger: ${alt}` : "View image larger"),
  },
};

const work: Work = {
  path: "/work",
  label: "Projects",
  title: `Projects – ${person.name}`,
  description: `Data analytics, SQL, Power BI, and IoT case studies by ${person.name}.`,
  relatedWriting: {
    title: "Related notes",
    fromProject: "From the case study",
  },
  projectNavigation: {
    label: "More projects",
    previous: "Previous project",
    next: "Next project",
  },
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Visuals & Credentials – ${person.name}`,
  description: `Selected project visuals and verified certifications of ${person.name}.`,
  copyrightNotice: (year) => `© ${year} ${person.name}`,
  viewer: {
    display: true,
    deepLink: true,
    optimizeImages: true,
    labels: {
      dialog: "Image viewer",
      open: (alt) => `View ${alt}`,
      close: "Close viewer",
      previous: "Previous image",
      next: "Next image",
      counter: (current, total) => `Image ${current} of ${total}`,
      error: "Couldn't load this image",
      retry: "Try again",
    },
  },
  images: [
    {
      src: "/images/projects/airbnb/cover.jpg",
      alt: "Global Airbnb Performance Dashboard — 10-city hospitality model visual",
      title: "Global Airbnb Performance Dashboard",
      year: "2026",
    },
    {
      src: "/images/projects/customer-shopping/cover.jpg",
      alt: "Customer Shopping Behavior Analysis — retail segmentation prism study",
      title: "Customer Shopping Behavior Analysis",
      year: "2026",
    },
    {
      src: "/images/projects/tata-1mg/cover.jpg",
      alt: "Tata 1mg Healthcare SQL Analytics — relational network visual",
      title: "Tata 1mg Healthcare SQL Analytics",
      year: "2026",
    },
    {
      src: "/images/projects/smart-lab-assistant/cover.jpg",
      alt: "Smart Lab Assistant Library — Raspberry Pi 4, ESP8266, and multilingual AI voice system",
      title: "Smart Lab Assistant Library",
      year: "2026",
    },
    {
      src: "/images/certs/deloitte-forage.png",
      alt: "Deloitte Data Analytics Job Simulation certificate issued via Forage (August 3, 2025)",
      title: "Deloitte Data Analytics Job Simulation",
      year: "2025",
    },
    {
      src: "/images/certs/google-genai.jpg",
      alt: "Google Cloud & Simplilearn Introduction to Generative AI certificate (March 18, 2025)",
      title: "Introduction to Generative AI",
      year: "2025",
    },
    {
      src: "/images/gallery/workspace.jpg",
      alt: "Minimal data analyst workspace with laptop and notebook",
      title: "Analytics Workspace",
      year: "2026",
    },
    {
      src: "/images/og/home.jpg",
      alt: "Architectural light and grid study — Data Analytics portfolio cover",
      title: "Editorial Grid Study",
      year: "2026",
    },
  ],
};

export {
  person,
  social,
  newsletter,
  backToTop,
  home,
  about,
  blog,
  work,
  gallery,
  search,
  footer,
};
