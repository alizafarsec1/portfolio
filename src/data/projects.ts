/**
 * Projects — the only place case studies are defined.
 *
 * To add a project later, copy one object in the `projects` array and change
 * its `id` (that id is the URL: /projects/<id>). Point `image` and each
 * gallery `src` at a file in `public/` (for example `/img/my-shot.png`).
 * Do not hardcode project cards in JSX. The site reads this array.
 *
 * Required fields for a new entry:
 *   id, title, category, description, techStack, image,
 *   metrics, liveUrl, githubUrl, date
 * Case-study pages also read meta, paragraphs, flow, gallery, highlights,
 * sqlLabel and sql. Leave liveUrl as "" when there is no public demo.
 */

export type ProjectMetric = {
  label: string;
  value: string;
};

export type ProjectShot = {
  src: string;
  caption: string;
  note: string;
};

export type Project = {
  /** URL slug. Must be unique. */
  id: string;
  title: string;
  /** Short shelf label, e.g. "data warehouse". */
  category: string;
  description: string;
  techStack: string[];
  /** Cover image. Path under public/, e.g. "/img/layers.jpg". */
  image: string;
  metrics: ProjectMetric[];
  /** Public demo. Empty string hides the button. */
  liveUrl: string;
  githubUrl: string;
  /** Display date, e.g. "2026" or "Dec 2026". */
  date: string;
  meta: string;
  paragraphs: string[];
  flow: string[];
  gallery: ProjectShot[];
  highlights: string[];
  sqlLabel: string;
  sql: string;
};

export const projects: Project[] = [
  {
    id: "snowflake-aws-pipeline-loading",
    title: "Snowflake & AWS Data Loading Pipeline",
    category: "cloud data engineering",
    description:
      "An end-to-end cloud data ingestion pipeline loading CSV datasets from Amazon S3 into Snowflake—progressing from legacy key-based loading to IAM Role Storage Integration, real-time Snowpipe streaming, and Time Travel recovery.",
    techStack: [
      "Snowflake",
      "SQL",
      "Amazon S3",
      "AWS IAM",
      "Amazon SQS",
      "Snowpipe",
      "SnowSQL / Snow CLI",
      "VS Code",
    ],
    image: "/images/snow_main.jpg",
    metrics: [
      {
        label: "Pipeline",
        value: "S3 → Integration → Snowpipe",
      },
      {
        label: "Auth Model",
        value: "Keyless IAM Role (ExternalId)",
      },
      {
        label: "Status",
        value: "GitHub-Ready (Sanitized)",
      },
    ],
    liveUrl: "",
    githubUrl: "https://github.com/alizafarsec1/snowflake_loading_data",
    date: "2027",
    meta: "Cloud Ingestion · Snowflake · AWS S3 & Snowpipe",
    paragraphs: [
      "This project demonstrates an end-to-end data loading and automation workflow between Amazon S3 and Snowflake. It progresses from basic manual bulk loading with access keys to production-grade keyless authentication using AWS IAM Roles, automated event-driven ingestion via Snowpipe, and table recovery through Time Travel.",
      "The initial phase sets up the target database (TEST_DB), schema, CSV file format (TESLA_FORMAT), and table (TESLA_STOCKS), validating staged files with LIST and preview queries before running bulk COPY INTO operations with ON_ERROR = 'SKIP_FILE'.",
      "To eliminate hardcoded AWS credentials, a keyless Storage Integration (S3_INTEGRATION) was configured alongside a custom IAM role and trust policy (trust-policy.txt) using Snowflake's IAM User ARN and External ID. Privileges were properly delegated from ACCOUNTADMIN to SYSADMIN following least-privilege RBAC practices.",
      "For near real-time ingestion, a second integration and external stage (S3_TESLA_STAGE) power an auto-ingesting Snowpipe (S3_TESLA_PIPE) with AUTO_INGEST = TRUE. The SQS notification_channel retrieved via SHOW PIPES connects S3 ObjectCreated events directly to the pipe for automated loading.",
      "Repository hygiene and security are enforced by replacing all AWS_KEY_ID, AWS_SECRET_KEY, account IDs, role ARNs, and bucket URLs with clean placeholders in tesla.sql, organizing assets into data/ and images/, and documenting the setup in README.md and AWS_Snowflake_Setup_Guide.pdf.",
      "Time Travel capabilities were also validated by dropping and restoring the TESLA_STOCKS table with UNDROP TABLE, confirming zero-backup instant recovery.",
    ],
    flow: [
      "Amazon S3 Bucket",
      "Storage Integration (IAM)",
      "External Stage",
      "Snowpipe (AUTO_INGEST)",
      "SQS Event Notification",
      "TESLA_STOCKS Table",
    ],
    gallery: [
      {
        src: "/images/snow_main.jpg",
        caption: "End-to-End Snowflake & AWS S3 Loading Architecture",
        note: "Main workflow diagram covering external stages, IAM trust integration, and Snowpipe.",
      },
      {
        src: "/images/snow_2.jpg",
        caption: "Pipeline Execution & Snowpipe Auto-Ingest Flow",
        note: "Supporting visual showing S3 event notifications feeding SQS and Snowpipe.",
      },
    ],
    highlights: [
      "Bulk Loading: Tested legacy key-based COPY INTO loading for TSLA.csv with ON_ERROR = 'SKIP_FILE'",
      "Keyless Security: Replaced static keys with Storage Integration + AWS IAM trust policy (sts:ExternalId)",
      "RBAC Setup: Delegated CREATE INTEGRATION, USAGE, and database privileges from ACCOUNTADMIN to SYSADMIN",
      "Real-Time Snowpipe: Automated ingestion via S3_TESLA_PIPE (AUTO_INGEST = TRUE) and SQS notification_channel",
      "Time Travel & Hygiene: Verified DROP/UNDROP recovery, sanitized placeholders, and modular data/ + images/ structure",
    ],
    sqlLabel: "SQL · Snowpipe Auto-Ingest & Time Travel",
    sql: "-- Create event-driven Snowpipe for automatic ingestion\nCREATE OR REPLACE PIPE S3_TESLA_PIPE AUTO_INGEST = TRUE AS\nCOPY INTO TESLA_STOCKS FROM @S3_TESLA_STAGE;\n\n-- Retrieve SQS notification_channel for S3 Event Notifications\nSHOW PIPES;\n\n-- Validate Time Travel recovery\nDROP TABLE TESLA_STOCKS;\nUNDROP TABLE TESLA_STOCKS;\nSELECT * FROM TESLA_STOCKS LIMIT 10;",
  },
  {
    id: "fabric-realtime-telemetry-dp700",
    title: "Fabric Real-Time Telemetry Pipeline",
    category: "real-time data engineering",
    description:
      "An end-to-end Microsoft Fabric Real-Time Intelligence pipeline streaming Python sensor telemetry through Eventstream schema transformations into an Eventhouse KQL table.",
    techStack: [
      "Microsoft Fabric",
      "DP-700",
      "Eventstream",
      "Eventhouse",
      "KQL",
      "Python",
      "Azure Event Hubs SDK",
      "VS Code",
    ],
    image: "/img/fb_eh_dp700.png",
    metrics: [
      {
        label: "Pipeline",
        value: "Python → Eventstream → KQL",
      },
      {
        label: "Validated Rows",
        value: "100+ events",
      },
      {
        label: "Status",
        value: "Live (Tenant Scoped)",
      },
    ],
    liveUrl: "",
    githubUrl: "https://github.com/alizafarsec1/fabric-eventstream-dp700/tree/main",
    date: "2026",
    meta: "Real-Time Ingestion · Microsoft Fabric · KQL Analytics",
    paragraphs: [
      "This project demonstrates an end-to-end real-time telemetry ingestion and querying solution built in Microsoft Fabric for DP-700 data engineering practice. It solves the practical challenge of ingesting nested JSON sensor payloads, enforcing schema contracts in flight, and querying live telemetry without exposing credentials or tenant boundaries.",
      "A Python telemetry simulator in VS Code streams JSON payloads containing temperature_readings arrays to a Fabric Eventstream Custom Endpoint (ce_temperature) using EventHubProducerClient.",
      "Inside the stream (es_dp700_e005_temperature), nested arrays are flattened with Expand, mapped and cast via ManageFields, evaluated alongside GroupBy and Join operators, and locked down with ManageFields1.",
      "Published streams land in the Eventhouse (eh_dp700) KQL table e005_temperature, where 100+ ingested records were verified using KQL queries in kql/code.kql.",
      "Security and repository hygiene are enforced upfront by keeping connection strings out of source code, documenting local setup through .env.example and .gitignore, and organizing artifacts into producer/, kql/, and assets/.",
      "Sanitized flow diagrams and cropped KQL screenshots document the execution path while keeping workspace IDs, tenant IDs, and SAS secrets out of public view.",
    ],
    flow: [
      "Python Producer",
      "Custom Endpoint",
      "Eventstream",
      "Expand & ManageFields",
      "Eventhouse (eh_dp700)",
      "KQL Queryset",
    ],
    gallery: [
      {
        src: "/img/fb_eh_dp700.png",
        caption: "End-to-End Real-Time Telemetry Pipeline Flowchart",
        note: "Exported light-theme architecture diagram showing VS Code, Eventstream operators, and Eventhouse.",
      },
      {
        src: "/img/fb_eh_sh_dp700.png",
        caption: "Eventhouse KQL Verification & Ingestion Proof",
        note: "Crop or redact workspace URLs, tenant IDs, and account details before publishing.",
      },
    ],
    highlights: [
      "Ingestion: Python simulator streaming JSON to ce_temperature",
      "Transformations: Expand, ManageFields, GroupBy/Join exploration, ManageFields1",
      "Storage & Querying: Eventhouse (eh_dp700) table e005_temperature with 100+ verified rows",
      "Repo Structure: Modular producer/, kql/, and assets/ layout",
      "Security: Sanitized .env.example, .gitignore, and redacted screenshots",
    ],
    sqlLabel: "KQL · Eventhouse Telemetry Verification",
    sql: "// Verify ingested telemetry rows and latest sensor readings\ne005_temperature\n| take 100\n| summarize event_count = count(), avg_temp = avg(to real(temperature)) by sensor, city\n| order by event_count desc;",
  },
  {
    id: "sql-data-warehouse",
    title: "Modern SQL Data Warehouse",
    category: "data warehouse",
    description:
      "A three-layer data warehouse consolidating raw CRM and ERP CSV files into a clean, business-ready star schema for analytical reporting.",
    techStack: [
      "SQL Server",
      "T-SQL",
      "ETL Pipelines",
      "Medallion Architecture",
      "Star Schema",
      "Data Modeling",
      "Data Quality",
      "Draw.io",
    ],
    image: "/img/layers.jpg",
    metrics: [
      {
        label: "Architecture",
        value: "Bronze · Silver · Gold",
      },
      {
        label: "Sources",
        value: "6 CRM & ERP files",
      },
      {
        label: "Model",
        value: "Star schema",
      },
    ],
    liveUrl: "",
    githubUrl: "https://github.com/alizafarsec1/sql-data-warehouse-project",
    date: "2026",
    meta: "End-to-End ETL · SQL Server · Medallion Architecture",
    paragraphs: [
      "This project demonstrates an end-to-end data warehousing and analytics solution built in SQL Server. It solves the real-world challenge of taking scattered, raw CSV files from two separate systems—CRM and ERP—and consolidating them into a single, reliable source of truth for business intelligence.",
      "I structured the warehouse using the Medallion Architecture across three distinct layers: Bronze, Silver, and Gold. The goal is a modular, transparent pipeline where raw data is preserved as-is before undergoing rigorous transformation.",
      "In the Bronze layer, six source CSV files from CRM and ERP systems are ingested directly into SQL Server tables using stored procedures. The Silver layer then handles data cleansing, standardization, normalization, and schema alignment to fix formatting and quality issues.",
      "For the Gold layer, I modeled the business-ready data into a clean star schema consisting of dimension and fact views (dim_customers, dim_products, and fact_sales). This dimensional structure simplifies complex joins and optimizes performance for analytical queries.",
      "Data reliability is enforced through dedicated validation scripts in the tests folder, checking for primary key uniqueness, unwanted spaces, and data consistency between the Silver and Gold layers. The pipeline focuses on the latest dataset snapshot rather than historical tracking.",
      "Finally, SQL-based analytics queries sit on top of the Gold layer to uncover actionable insights into customer behavior, product performance, and overall sales trends.",
    ],
    flow: [
      "CRM & ERP CSVs",
      "Bronze (Raw)",
      "Silver (Clean)",
      "DQ Checks",
      "Gold (Star Schema)",
      "SQL Analytics",
    ],
    gallery: [
      {
        src: "/img/layers.jpg",
        caption: "Medallion Data Architecture (Bronze, Silver, Gold)",
        note: "Export your Draw.io high-level architecture diagram from 02_docs/ as an SVG or PNG and place it here.",
      },
      {
        src: "/img/star_schema.jpeg",
        caption: "Gold Layer Star Schema (dim_customers, dim_products, fact_sales)",
        note: "Export your Star Schema diagram from 02_docs/ to show how CRM and ERP tables join.",
      },
      {
        src: "/img/data_flow.jpeg",
        caption: "SSMS ETL Execution & Data Quality Checks",
        note: "Take a screenshot of SSMS showing your stored procedures running cleanly with execution times.",
      },
    ],
    highlights: [
      "Architecture: Medallion (Bronze, Silver, Gold layers)",
      "Sources: 6 raw CSV files integrated from CRM and ERP",
      "Model: Star Schema (dim_customers, dim_products, fact_sales)",
      "Automation: Modular T-SQL Stored Procedures for ETL",
      "Quality: Automated SQL validation checks in 04_tests/",
    ],
    sqlLabel: "T-SQL · Gold Layer Analytical Query",
    sql: "-- Business Intelligence query on the Gold layer Star Schema\nSELECT\n    p.category,\n    c.country,\n    COUNT(DISTINCT f.order_number) AS total_orders,\n    SUM(f.quantity) AS total_units_sold,\n    SUM(f.sales_amount) AS total_revenue\nFROM gold.fact_sales AS f\nLEFT JOIN gold.dim_products AS p\n    ON f.product_key = p.product_key\nLEFT JOIN gold.dim_customers AS c\n    ON f.customer_key = c.customer_key\nGROUP BY\n    p.category,\n    c.country\nORDER BY\n    total_revenue DESC;",
  },
  {
    id: "peopleops-data-warehouse-pipeline",
    title: "PeopleOps Data Engineering Pipeline & Analytics Warehouse",
    category: "data engineering",
    description:
      "An automated 6-stage HR and attendance data pipeline featuring SCD Type 2 tracking, financial leakage auditing, and robust data quality assertions.",
    techStack: [
      "Python",
      "Pandas",
      "T-SQL",
      "SQL Server",
      "Star Schema",
      "SCD Type 2",
      "ETL Architecture",
      "Data Quality",
    ],
    image: "/img/hackatone1.png",
    metrics: [
      {
        label: "Records referenced",
        value: "182k+",
      },
      {
        label: "Pipeline stages",
        value: "6",
      },
      {
        label: "History",
        value: "SCD Type 2",
      },
    ],
    liveUrl: "",
    githubUrl: "https://github.com/alizafarsec1/smit_hackathons",
    date: "2026",
    meta: "End-to-End Case Study · Python · T-SQL · Star Schema · 182k+ Records",
    paragraphs: [
      "PeopleOps is an advanced data engineering case study designed to ingest messy, multi-source human resources and biometric attendance logs, transforming them into a production-ready analytical data warehouse.",
      "The architecture flows through six explicit stages managed by Python and Microsoft SQL Server: raw extraction with programmatic row hashing for idempotency, staging cleanup, attendance rules engine, star schema dimensional modeling, executive CFO analytics, and automated data quality assertions.",
      "By maintaining Slowly Changing Dimension (SCD) Type 2 tracking for employee histories and isolating rejected corrupt punches into dedicated audit logs, the pipeline ensures historical accuracy and data integrity across more than 182,000 processed records.",
    ],
    flow: [
      "Raw Ingestion",
      "Transform & Clean",
      "Attendance Rules",
      "Star Schema & SCD2",
      "CFO Analytics",
      "Data Quality Checks",
    ],
    gallery: [
      {
        src: "/img/hackatone1.png",
        caption: "Six-Stage Modular Script Workflow",
        note: "Step-by-step execution path from raw ingestion scripts to automated data quality checks.",
      },
      {
        src: "/img/hackatanone2.png",
        caption: "Complete Architecture, Star Schema & Achievements Overview",
        note: "Comprehensive visual breakdown showing data sources, 6 ETL stages, dimensional model, key achievements, and tech stack.",
      },
    ],
    highlights: [
      "Processed 182,000+ daily attendance records seamlessly",
      "100% idempotent loading using programmatic row hashing (_row_hash)",
      "SCD Type 2 history tracking for employee department and attribute changes",
      "Automated Financial Leakage Audits detecting post-separation payouts",
      "Rigorous automated Data Quality assertions across all warehouse layers",
    ],
    sqlLabel: "T-SQL · CFO Financial Leakage Audit Query",
    sql: "-- Detect salary payments made after an employee's resignation date\nWITH SeparatedEmployees AS (\n    SELECT \n        employee_id,\n        resignation_date\n    FROM warehouse.dim_employee\n    WHERE resignation_date IS NOT NULL \n      AND is_current = 1\n)\nSELECT \n    p.employee_id,\n    p.pay_date,\n    p.net_salary,\n    e.resignation_date\nFROM raw_payroll AS p\nINNER JOIN SeparatedEmployees AS e \n    ON p.employee_id = e.employee_id\nWHERE p.pay_date > e.resignation_date\nORDER BY p.pay_date DESC;",
  },
  {
    id: "python-analysis-projects",
    title: "Python Exploratory Data Analysis",
    category: "data analysis",
    description:
      "Three end-to-end exploratory data analysis projects uncovering trends across Netflix streaming catalogs, 10,000+ Google Play Store apps, and a decade of Scala GitHub commits.",
    techStack: [
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Jupyter Notebook",
      "EDA",
      "Data Cleaning",
    ],
    image: "/img/netflix-duration-plot.png",
    metrics: [
      {
        label: "Studies",
        value: "3 notebooks",
      },
      {
        label: "Play Store apps",
        value: "10,000+",
      },
      {
        label: "Scala commits",
        value: "~30,000",
      },
    ],
    liveUrl: "",
    githubUrl: "https://github.com/alizafarsec1/python-analysis-projects",
    date: "2026",
    meta: "Case Studies · Python · Pandas · Matplotlib",
    paragraphs: [
      "This repository brings together three practical data analysis case studies built in Python. Each notebook tackles a real-world dataset from raw CSV ingestion and cleaning to statistical aggregation and visual storytelling.",
      "In the Netflix and The Office study, I analyzed movie release histories and episode viewership records to test whether feature films are getting shorter over time and to identify which guest stars appeared in the highest-rated episodes.",
      "For the Google Play Store market analysis, I processed over 10,000 Android app listings alongside user review sentiment data. By cleaning inconsistent size, install, and pricing strings, I compared category popularity, rating distributions, and monetization patterns.",
      "The third project examines nearly 30,000 Git commits and pull requests spanning over ten years of the Scala programming language. Merging Git logs with GitHub metadata revealed core contributors, release cycles, and long-term maintenance trends.",
      "Across all three workflows, the focus is on reproducible Jupyter Notebooks—handling missing values, standardizing messy text fields, grouping time-series records, and exporting clear Matplotlib and Seaborn charts that directly answer business and product questions.",
    ],
    flow: [
      "Raw CSVs",
      "Data Cleaning",
      "Pandas Aggregation",
      "Statistical Checks",
      "Visualizations",
      "Key Insights",
    ],
    gallery: [
      {
        src: "/img/netflix-duration-plot.png",
        caption: "Netflix Movie Durations by Release Year (Matplotlib)",
        note: "Scatter plot tracking movie length trends across decades and highlighting genre shifts.",
      },
      {
        src: "/img/google-play-categories.png",
        caption: "Google Play Store App Ratings & Category Distribution",
        note: "Analysis of 10,000+ Android apps comparing category share, pricing, and user review sentiment.",
      },
      {
        src: "/img/scala-commit-history.png",
        caption: "Scala Language 10-Year GitHub Commit Timeline",
        note: "Time-series breakdown of ~30,000 commits and top contributor activity over a decade.",
      },
    ],
    highlights: [
      "Scope: 3 complete EDA notebooks on real-world datasets",
      "Netflix Study: Movie duration trends & guest star impact",
      "Play Store Study: 10,000+ apps & user review sentiment",
      "Scala History: ~30,000 Git commits analyzed over 10+ years",
      "Stack: Python, Pandas, NumPy, Matplotlib & Seaborn",
    ],
    sqlLabel: "Python · Pandas & Matplotlib Snippet",
    sql: "# Cleaning app price strings and analyzing category averages\nimport pandas as pd\n\napps['Price'] = apps['Price'].str.replace('$', '', regex=False).astype(float)\napps['Installs'] = apps['Installs'].str.replace('[+,]', '', regex=True).astype(int)\n\ncategory_summary = (\n    apps.groupby('Category')\n    .agg(total_apps=('App', 'count'), avg_rating=('Rating', 'mean'), total_installs=('Installs', 'sum'))\n    .sort_values(by='total_installs', ascending=False)\n)\nprint(category_summary.head(10))",
  },
  {
    id: "banks-etl-pipeline",
    title: "Global Banks ETL Pipeline",
    category: "etl pipeline",
    description:
      "An end-to-end Python pipeline that scrapes global bank valuations from the web, applies multi-currency conversions, loads dual CSV and SQLite targets, and records timestamped execution logs.",
    techStack: [
      "Python",
      "Pandas",
      "BeautifulSoup",
      "Requests",
      "SQLite",
      "Web Scraping",
      "ETL",
      "Logging",
    ],
    image: "/img/pipeline.jpeg",
    metrics: [
      {
        label: "Currencies",
        value: "USD · GBP · EUR · INR",
      },
      {
        label: "Targets",
        value: "CSV + SQLite",
      },
      {
        label: "Built with",
        value: "Python · Pandas",
      },
    ],
    liveUrl: "",
    githubUrl: "https://github.com/alizafarsec1/etl-with-python",
    date: "2026",
    meta: "Automated Pipeline · Python · Pandas · SQLite",
    paragraphs: [
      "This project implements a standalone ETL workflow in Python to collect, enrich, and store financial rankings for the world's largest banks. Instead of relying on static files, it pulls live HTML records directly from an archived web source.",
      "During the extraction phase, Requests and BeautifulSoup fetch the target webpage and isolate the relevant HTML table, parsing it cleanly into a structured Pandas DataFrame.",
      "In the transformation stage, the script reads local foreign exchange multipliers to compute market capitalization across three additional currencies—British Pounds, Euros, and Indian Rupees—rounded to two decimal places.",
      "The loading step writes the enriched dataset to two separate destinations: a flat CSV file for quick sharing and a relational SQLite database table for structured querying.",
      "Every stage writes timestamped status updates to a dedicated log file, resetting cleanly at the start of each run so execution health and step completion can be audited anytime.",
    ],
    flow: ["Web Scrape", "HTML Parse", "FX Transform", "CSV Export", "SQLite Load", "SQL & Logs"],
    gallery: [
      {
        src: "/img/pipeline.jpeg",
        caption: "End-to-End Banks ETL Architecture",
        note: "Original workflow diagram from the repository mapping extraction, transformation, and dual loading.",
      },
      {
        src: "/img/banks-etl-flow.png",
        caption: "Multi-Currency Transformation & Dual Storage Flow",
        note: "Visual breakdown showing USD conversion into GBP, EUR, and INR alongside CSV and SQLite outputs.",
      },
      {
        src: "/img/banks-market-cap.png",
        caption: "Top Global Banks Multi-Currency Comparison",
        note: "Editorial chart comparing leading bank valuations across converted currency columns.",
      },
    ],
    highlights: [
      "Extraction: Automated HTML table scraping via Requests & BeautifulSoup",
      "Transformation: Multi-currency conversion (USD to GBP, EUR, INR)",
      "Storage: Dual output to CSV and relational SQLite database",
      "Observability: Custom timestamped audit logging per pipeline stage",
      "Verification: Automated SQL queries executed post-load via Pandas",
    ],
    sqlLabel: "Python · Multi-Currency Transform & SQLite Load",
    sql: "def enrich_and_store(records_df, fx_rates, db_conn):\n    for currency, factor in fx_rates.items():\n        col = f'Value_{currency}'\n        records_df[col] = (records_df['Value_USD'] * factor).round(2)\n    records_df.to_sql('bank_rankings', db_conn, if_exists='replace', index=False)\n    return pd.read_sql('SELECT * FROM bank_rankings LIMIT 5', db_conn)",
  },
];
