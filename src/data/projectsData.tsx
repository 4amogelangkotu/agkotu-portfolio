// src/data/projectsData.ts
import React from 'react';

import tsdMain from '../assets/tsd/tsd-main.webp';
import tsdGnn1 from '../assets/tsd/tsd-gnn-1.webp';
import tsdGnn2 from '../assets/tsd/tsd-gnn-2.webp';
import tsdGnn3 from '../assets/tsd/tsd-gnn-3.webp';
import tsdGnn4 from '../assets/tsd/tsd-gnn-4.webp';
import tsdKnn1 from '../assets/tsd/tsd-knn-1.webp';
import tsdKnn2 from '../assets/tsd/tsd-knn-2.webp';
import tsdKnn3 from '../assets/tsd/tsd-knn-3.webp';
import tsdLogo from '../assets/tsd/tsd-logo.svg';
import btLogo from '../assets/bt/bt-logo.svg';
import btDashboard from '../assets/bt/bt-dashboard.webp';
import btPortfolio from '../assets/bt/bt-portfolio.webp';
import btRiskAssessment from '../assets/bt/bt-risk-assessment.webp';
import btPortfolioBuilder from '../assets/bt/bt-portfolio-builder.webp';
import btAllocation from '../assets/bt/bt-allocation.webp';
import btBrokerDetails from '../assets/bt/bt-broker-details.webp';
import btWallet from '../assets/bt/bt-wallet.webp';
import btOrders from '../assets/bt/bt-orders.webp';
import btEducation from '../assets/bt/bt-education.webp';
import atLogo from '../assets/at/at-logo.svg';
import atProducts from '../assets/at/at-products.webp';
import atCart from '../assets/at/at-cart.webp';
import atManager from '../assets/at/at-manager.webp';
import atProductDetails from '../assets/at/at-product-details.webp';
import atCheckout from '../assets/at/at-checkout.webp';
import atInvoice from '../assets/at/at-invoice.webp';
import atReviews from '../assets/at/at-reviews.webp';
import atDashboard from '../assets/at/at-dashboard.webp';
import atOrders from '../assets/at/at-orders.webp';
import csLogo from '../assets/cs/cs-logo.svg';
import csDashboard from '../assets/cs/cs-dashboard.webp';
import csTransactions from '../assets/cs/cs-transactions.webp';
import csImport from '../assets/cs/cs-import.webp';
import csRules from '../assets/cs/cs-rules.webp';
import csBudgets from '../assets/cs/cs-budgets.webp';
import csSavings from '../assets/cs/cs-savings.webp';
import csRecurring from '../assets/cs/cs-recurring.webp';
import csReports from '../assets/cs/cs-reports.webp';
import csMobile from '../assets/cs/cs-mobile.webp';


// Define the structure for a section item
export interface ProjectSectionItem {
  title: string;
  items: string[];
}

export interface GalleryImage {
  src: string;
  caption: string;
}

// Define the structure for a single project
export type ProjectAccent = "green" | "blue" | "red";

export interface ProjectData {
  id: string;
  title: string;
  logo: string;
  // Accent colour used for the project page badges, borders and gallery
  accent: ProjectAccent;
  date: string;
  description: React.ReactNode;
  techStack: string[];
  sections: ProjectSectionItem[];
  galleryImages?: GalleryImage[];
  // Buttons under the overview, in the order given
  links?: ProjectLink[];
}

export type ProjectLinkKind = "github" | "website" | "docs";

export interface ProjectLink {
  label: string;
  href: string;
  kind: ProjectLinkKind;
}

// --- Individual Project Data Definitions ---

const trafficSignProjectSections: ProjectSectionItem[] = [
  {
    title: "Situation",
    items: [
      "Our Data Structures & Algorithms module asked us to apply the course's data structures to a real problem. We chose road sign recognition as a road-safety learning tool, and deliberately avoided computer vision and machine learning libraries such as OpenCV and TensorFlow, so that every step of the pipeline would be visible and explainable.",
    ],
  },
  {
    title: "Task",
    items: [
      "Build a desktop app that loads a photo, locates the sign, describes its colour and shape, predicts whether it is a Regulatory, Warning or Information sign, and suggests what a driver should do. It also had to show which known signs the input looks most like, and why.",
    ],
  },
  {
    title: "Action",
    items: [
      "Edge and Region Detection: a hand-written 3x3 Sobel operator over grayscale pixels, followed by a breadth-first flood fill that groups connected edge pixels into candidate bounding boxes.",
      "Colour and Shape Features: pixels are classified by HSB hue and saturation, and each sign is measured for circularity, corner count and a width test for triangles, producing a 7-value feature vector.",
      "Weighted Nearest-Neighbour Classifier: a priority queue ranks the 65 reference signs by a weighted Euclidean distance that favours colour and shape, the 5 closest vote on the category, and shape rules handle triangles and octagons.",
      "Visual Similarity Graph: a 4-nearest-neighbour graph over the reference images, comparing 32-bin colour histograms (chi-squared) and a 4x4 brightness grid, with a penalty that stops red signs matching blue ones.",
      "Interactive JavaFX Views: the neighbour graph is drawn with a force-directed layout, with hover previews of each sign and a score breakdown for every match.",
    ],
  },
  {
    title: "Result",
    items: [
      "The finished app runs the full chain from an imported photo to a predicted category, a driver-action message and the 4 closest reference signs, each with its similarity scores. Adding a reference sign needs no training: drop the image into the folder and regenerate the feature file. We did not formally measure classification accuracy, which would be the next step.",
    ],
  },
];

const benchmarkTraderProjectSections: ProjectSectionItem[] = [
  {
    title: "Situation",
    items: [
      "Financial markets are intimidating for beginners, and practising with real money is high-risk. Our team saw a need for a realistic, risk-free simulation environment that could bridge the gap between novice traders and professional brokers: a 'dual-role' ecosystem that simulates real-world market dynamics, including trade proposals, approvals and portfolio management.",
    ],
  },
  {
    title: "Task",
    items: [
      "As a four-person final-year team, we set out to build a cross-platform solution: a responsive web platform for clients and brokers, a Node.js API, and a companion Flutter mobile app. The key challenge was keeping balances, trades and messages in sync across web and mobile while supporting real-time communication between clients and brokers.",
    ],
  },
  {
    title: "My Role",
    items: [
      "I owned the client side of the React web app, building the pages a trader uses every day: the dashboard, portfolio, assets and markets, trade proposals, orders, wallet, messages, profile, news, education and reports.",
      "Built the client onboarding journey from registration through the risk assessment questionnaire to broker selection and confirmation, which feeds the platform's broker matching.",
      "Implemented authentication with JWT access tokens, protected routes, and separate layouts and navigation for clients and brokers.",
      "Connected the client pages to the Node.js API with Axios and TanStack Query, with skeleton loading states, and contributed to the API's client broker endpoints.",
      "Built portfolio visualisations such as the asset allocation chart, plus downloadable client reports generated with html2canvas.",
    ],
  },
  {
    title: "Action",
    items: [
      "Web Platform: React, TypeScript, Tailwind CSS and shadcn/ui components for a responsive, professional interface with separate client and broker experiences.",
      "Broker Matching: a 'Smart Match' algorithm analyses each client's risk tolerance and financial goals to pair them with the most suitable broker.",
      "Real-Time Backend: a Node.js, Express and Prisma API on PostgreSQL, with Supabase powering real-time 'WhatsApp-style' messaging between clients and brokers across web and mobile.",
      "Automation: the trade lifecycle is automated end to end, with profit calculations and wallet updates applied as soon as a trade completes.",
    ],
  },
  {
    title: "Result",
    items: [
      "The project ranked #14 out of the Top 20 final-year projects in UJ's Academy of Computer Science and Software Engineering. It delivers a professional-grade experience where users can practise trading strategies risk-free, supported by real-time synchronisation across web and mobile."
    ],
  },
];

const aThriftersProjectSections: ProjectSectionItem[] = [
  {
    title: "Situation",
    items: [
      "Fast fashion creates a lot of waste, and thrift stores are a practical alternative, but many second-hand sellers don't have a proper online store. I wanted to build what a small thrift store would need to sell online.",
    ],
  },
  {
    title: "Task",
    items: [
      "Build a two-tier e-commerce app where the web front end never talks to the database directly, serving two roles (customers and managers) and covering the full purchase flow: catalogue, cart, checkout, invoices and order status.",
    ],
  },
  {
    title: "Action",
    items: [
      "WCF Service Layer: a 31-operation WCF service contract with data transfer objects, so the ASP.NET Web Forms client does all of its data access through a generated service proxy.",
      "Relational Data Model: a 7-table SQL Server schema (users, products, cart, wishlist, reviews, invoices and invoice items) mapped with LINQ to SQL, with each invoice line keeping the price paid at the time of purchase.",
      "Checkout and Invoicing: checkout adds 15% VAT, checks stock, reduces inventory, records every line on an invoice and clears the cart; customers can then view their order history and invoice details.",
      "Role-Based Access: session-based roles drive separate navigation for guests, customers and managers and protect each page, with passwords stored as hashes.",
      "Manager Tools: a dashboard with revenue, order, customer and product totals, product create, edit and soft-delete with image upload, and order status updates.",
      "Verified-Buyer Reviews: customers can rate and review a product only if it appears on one of their past invoices.",
    ],
  },
  {
    title: "Result",
    items: [
      "The app covers the full shopping flow for both customers and managers, from browsing the catalogue to an invoice the customer can view. Building it taught me service-oriented design, relational modelling and state management in Web Forms, and showed me what I would improve next: wrapping checkout in a database transaction and moving to salted password hashing.",
    ],
  },
];

const coinsteadProjectSections: ProjectSectionItem[] = [
  {
    title: "Situation",
    items: [
      "Budgeting apps tend to fail at the boring part: getting transactions in. Typing every purchase by hand is what makes people give up, and a household's money is spread over cheque, savings and credit accounts, with bills that repeat every month. I wanted one app that could take a bank statement as it comes from the bank and turn it into a budget, a savings plan and a net worth figure.",
    ],
  },
  {
    title: "Task",
    items: [
      "Build and run a multi-user product on my own, end to end: a Next.js web app and a separate Express REST API, deployed and dependable enough for daily use. That meant a statement import that is safe to review before anything is saved, recurring bills that post themselves, sessions that can be revoked, and a layout that works on a phone in a shop queue.",
    ],
  },
  {
    title: "Action",
    items: [
      "Statement Import: CSV and PDF uploads become a preview table that saves nothing until the user confirms. CSV headers are matched against common bank column names and ambiguous dates are settled across the whole file; PDFs are read by a local parser, so no statement leaves the server, with Claude as an optional AI path.",
      "Category Rules: user keyword rules beat every other category suggestion, and can be generated from history by finding words that appear at least twice and always in the same category.",
      "Duplicate Detection: imported rows are matched against existing transactions by calendar day in the user's own time zone, amount to the cent and type, and each existing transaction can flag only one row.",
      "Scheduled Recurring Transactions: an hourly Vercel schedule runs every user's due rules and backfills missed occurrences on their own dates, and overlapping runs never write an occurrence twice. A daily keep-alive stops the free Supabase database from pausing.",
      "Budgets, Savings and Net Worth: budgets can span several categories with monthly, daily or custom periods and a configurable financial-month start day; savings goals split one account's balance by allocation; credit accounts count as liabilities in net worth.",
      "Sessions and Security: bcrypt passwords, JWTs that carry a per-user token version so a password change or 'log out everywhere' ends every session, rate limits on login and sign-up counted in Postgres so every serverless instance shares them, Zod request validation, Helmet headers and CORS limited to the web app's origins.",
      "Mobile-First Interface: Next.js App Router with Tailwind and shadcn/ui, with a bottom tab bar on phones, lists instead of wide tables, dialogs that open as bottom sheets, 40-44px tap targets, undo on deletes and light-theme colours that meet contrast minimums.",
      "Testing: 208 Vitest tests: 97 unit tests on the parsers, date, recurrence and rate-limit rules, and 111 integration tests that run the real Express app against a throwaway Postgres container in Docker. Known bugs are pinned as expected failures until they are fixed.",
    ],
  },
  {
    title: "Result",
    items: [
      "Both apps are live on Vercel and deploy from main on every push, with the API documented in OpenAPI at /docs. Running it in production taught me as much as building it: an api/ folder once hid the Express routes and took the API down, which I traced, fixed and documented. Next on the roadmap are shared household budgets, accounts in different currencies, and matching both sides of a transfer on imported statements.",
    ],
  },
];

// --- Main Export Array ---

export const allProjects: ProjectData[] = [
  {
    id: "coinstead",
    title: "Coinstead",
    logo: csLogo,
    accent: "green",
    date: "Aug 2026 - Present | Solo Project",
    description: (
      <p>
        Coinstead is a household money app I designed, built and deployed on my own: a <span className="text-green-400">Next.js web app</span> on top of a separate <span className="text-green-400">Express and Prisma REST API</span> on Postgres. It tracks accounts, transfers, budgets, savings goals, shopping lists and net worth, and gets transactions in by <span className="text-green-400">importing CSV or PDF bank statements</span>, with category rules, duplicate detection and a review step before anything is saved. Recurring bills post themselves on an <span className="text-green-400">hourly schedule</span>, and the API is covered by unit and integration tests.
      </p>
    ),
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Supabase",
      "Zod",
      "JWT",
      "Vitest",
      "Docker",
      "Vercel",
      "Claude API",
    ],
    sections: coinsteadProjectSections,
    links: [
      { label: "Open Live App", href: "https://coinstead-web.vercel.app", kind: "website" },
      { label: "Web Repository", href: "https://github.com/4amogelangkotu/coinstead-web", kind: "github" },
      { label: "API Repository", href: "https://github.com/4amogelangkotu/coinstead-api", kind: "github" },
      { label: "API Docs", href: "https://coinstead-api.vercel.app/docs", kind: "docs" },
    ],
    galleryImages: [
      {
        src: csDashboard,
        caption: "Dashboard: Net worth with debts subtracted, income and spending for the financial month (here starting on payday, the 25th), budget progress and recent transactions.",
      },
      {
        src: csImport,
        caption: "Statement Import: A bank CSV parsed into a review table. Category rules fill in the categories, a row already on the account is flagged as a possible duplicate and left unticked, and nothing is saved until the import is confirmed.",
      },
      {
        src: csRules,
        caption: "Category Rules: Keyword rules that categorise imported rows ahead of the built-in guesses, with 'Generate from history' to propose rules from past transactions.",
      },
      {
        src: csTransactions,
        caption: "Transactions: Search, account, category, type and date filters, sortable columns, and categories that can be changed straight from the list.",
      },
      {
        src: csBudgets,
        caption: "Budgets: Totals across every budget, budgets that cover several categories, and a custom-period event budget for the December holidays.",
      },
      {
        src: csRecurring,
        caption: "Recurring Transactions: Salary, bills and a monthly savings transfer, run automatically every hour by a Vercel schedule that catches up anything missed.",
      },
      {
        src: csSavings,
        caption: "Savings Goals: Three goals sharing one savings account by allocation, each with the monthly amount needed to reach its target date.",
      },
      {
        src: csReports,
        caption: "Reports: Spending by category, income against expenses per financial month, and each budget's spend against its limit.",
      },
      {
        src: csMobile,
        caption: "On a Phone: A bottom tab bar with a quick-add button, transaction lists in place of wide tables, and a shopping list made for one-handed use in the shop.",
      },
    ],
  },
  {
    id: "traffic-sign-detector",
    title: "Traffic Sign Detection & Classification System",
    logo: tsdLogo,
    accent: "red",
    date: "Mar 2025 - May 2025 | DSA Group Project",
    description: (
      <p>
        A JavaFX desktop app that takes a photo of a South African road sign, finds the sign, and classifies it as <span className="text-green-400">Regulatory, Warning or Information</span>, then shows the most visually similar signs from a 65-image reference set. Every image processing and matching step is written by hand in Java, with <span className="text-green-400">no OpenCV or machine learning libraries</span>: Sobel edge detection, flood-fill region detection, HSB colour analysis, shape metrics and <span className="text-green-400">nearest-neighbour search</span>.
      </p>
    ),
    techStack: [
      "Java",
      "JavaFX",
      "Image Processing",
      "Sobel Edge Detection",
      "BFS",
      "Priority Queues",
      "k-Nearest Neighbours",
      "Graph Algorithms",
    ],
    sections: trafficSignProjectSections,
    links: [
      { label: "View GitHub Repository", href: "https://github.com/4amogelangkotu/traffic-sign-detector", kind: "github" },
    ],
    galleryImages: [
      {
        src: tsdMain,
        caption: "Main Dashboard: The imported photo beside the processed version, with Sobel edges and a bounding box around each connected edge region."
      },
      {
        src: tsdGnn1,
        caption: "Classifier Tab: The input sign, its extracted features, and a graph linking it to the 5 nearest reference signs that vote on its category."
      },
      {
        src: tsdGnn2,
        caption: "Neighbour Graph: A close-up of the input sign connected to its 5 nearest reference signs."
      },
      {
        src: tsdGnn3,
        caption: "Extracted Features: The colour, shape, corner count and other feature values computed for the input sign, with the predicted category."
      },
      {
        src: tsdGnn4,
        caption: "Prediction & Action: The predicted category (e.g. 'Warning') translated into an instruction for the driver."
      },
      {
        src: tsdKnn1,
        caption: "Visual Search Tab: The uploaded sign is cropped by colour and compared against all 65 reference signs."
      },
      {
        src: tsdKnn2,
        caption: "Similarity Graph: The 4-nearest-neighbour graph of the reference signs, laid out with a force-directed algorithm."
      },
      {
        src: tsdKnn3,
        caption: "Closest Matches: The 4 most similar reference signs, each with its colour and structure similarity scores."
      },
    ]
  },
  {
    id: "benchmark-trader",
    title: "Benchmark Trader",
    logo: btLogo,
    accent: "blue",
    date: "Feb 2025 - Oct 2025 | Ranked #14 in UJ ACSSE Top 20 Projects",
    description: (
      <p>
        Benchmark Trader is a full-stack demo trading platform built by a four-person team, from concept to deployment. It pairs novice traders with brokers through a smart matching algorithm driven by a <span className="text-green-400">risk-assessment questionnaire</span>, and handles the complete trade lifecycle with <span className="text-green-400">real-time analytics, direct messaging and a companion Flutter mobile app</span>. I owned the <span className="text-green-400">client side of the React web app</span>: onboarding, authentication, the trader dashboard, portfolio, markets, orders and reports, all connected to the team's Node.js API.
      </p>
    ),
    techStack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "TanStack Query",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Supabase",
      "Flutter",
      "Git",
    ],
    sections: benchmarkTraderProjectSections,
    links: [
      { label: "View Project Website", href: "https://adam.uj.ac.za/projectsday/teamweb/Team32/index.html", kind: "website" },
    ],
    galleryImages: [
      {
        src: btDashboard,
        caption: "Client Dashboard: Portfolio summary, the client's assigned broker, pending trade proposals to accept or reject, and active positions.",
      },
      {
        src: btPortfolio,
        caption: "Portfolio: Portfolio value, holdings and risk level, with asset class and holding allocation charts that switch between pie, bar and doughnut views.",
      },
      {
        src: btRiskAssessment,
        caption: "Risk Assessment: The 9-question onboarding questionnaire that scores a client's risk tolerance.",
      },
      {
        src: btPortfolioBuilder,
        caption: "Portfolio Builder: Clients choose a conservative, balanced or aggressive model, or create a custom one.",
      },
      {
        src: btAllocation,
        caption: "Portfolio Allocation: The chosen model's allocation chart and the client's risk profile, saved with their answers for the broker to review.",
      },
      {
        src: btBrokerDetails,
        caption: "Broker Details: Fees, services and supported order types for a broker, with a one-click request to connect.",
      },
      {
        src: btWallet,
        caption: "Wallet: Balance, account summary and transaction history, with deposits and withdrawals.",
      },
      {
        src: btOrders,
        caption: "Order History: Executed orders with search, type, status and date filters, plus CSV export.",
      },
      {
        src: btEducation,
        caption: "Education Center: A searchable investment glossary, video library, beginner articles and knowledge checks.",
      },
    ],
  },
  {
    id: "a-thrifters",
    title: "A-Thrifters",
    logo: atLogo,
    accent: "blue",
    date: "Dec 2025 - Jan 2026",
    description: (
      <p>
        A second-hand clothing store built in C#, with an <span className="text-green-400">ASP.NET Web Forms</span> front end and a separate <span className="text-green-400">WCF service</span> handling all business logic and data access. Customers can browse and search the catalogue, keep a cart and wishlist, check out with 15% VAT, view their order history and review items they have bought. Managers get a <span className="text-green-400">dashboard of store totals</span>, product management with image upload, order status updates and the ability to add other managers.
      </p>
    ),
    techStack: [
      "C#",
      "ASP.NET Web Forms",
      "WCF Services",
      "LINQ to SQL",
      "SQL Server",
      "Bootstrap",
      "jQuery",
    ],
    sections: aThriftersProjectSections,
    links: [
      { label: "View GitHub Repository", href: "https://github.com/4amogelangkotu/A-Thrifters", kind: "github" },
    ],
    galleryImages: [
      {
        src: atProducts,
        caption: "Product Catalogue: Keyword search plus category tabs (Tops, Bottoms, Footwear, Accessories) that filter the product grid in the browser.",
      },
      {
        src: atProductDetails,
        caption: "Product Details: Live stock availability, star rating, add to cart with a quantity, and a wishlist button.",
      },
      {
        src: atCart,
        caption: "Shopping Cart: Cart items are stored in the database per customer, with an order summary before checkout.",
      },
      {
        src: atCheckout,
        caption: "Checkout: Shipping details with a South African province list, 15% VAT in the order summary, and a clearly marked demo payment form.",
      },
      {
        src: atInvoice,
        caption: "Invoice: Each line keeps the price it was sold at, with a 'Review Item' shortcut for products the customer bought.",
      },
      {
        src: atReviews,
        caption: "Verified-Buyer Reviews: Customers can only rate and review products that appear on one of their invoices.",
      },
      {
        src: atDashboard,
        caption: "Manager Dashboard: Store totals for revenue, orders, customers and active products, plus links to the management tools.",
      },
      {
        src: atOrders,
        caption: "All Customer Orders: Managers see every order and update its status to Paid, Shipped, Delivered or Cancelled.",
      },
      {
        src: atManager,
        caption: "Product Manager: Managers create, edit and soft-delete products, including stock levels and image uploads.",
      },
    ],
  },
];