/**
 * Credentials — Snowflake University badges and any future certificates.
 *
 * To add a badge, copy one object and give it a new `id`. Put the shield and
 * the certificate in `public/badges/<id>/` and point `image` and
 * `certificate` at those files. The Credentials section and its preview
 * modal both read this array. Do not hardcode badge cards in JSX.
 */

export type BadgeMetric = {
  label: string;
  value: string;
};

export type Badge = {
  /** Stable id. Used as the modal key. Must be unique. */
  id: string;
  title: string;
  category: string;
  description: string;
  issuer: string;
  /** Display date, e.g. "December 17, 2026". */
  date: string;
  /** Shield image under public/. */
  image: string;
  /** Certificate image under public/. */
  certificate: string;
  techStack: string[];
  metrics: BadgeMetric[];
  highlights: string[];
  paragraphs: string[];
  githubUrl: string;
  /** Public verification link. Empty string hides it. */
  verifyUrl: string;
  meta: string;
};

export const badges: Badge[] = [
  {
    "id": "snowflake-hands-on-data-warehouse",
    "title": "Hands-On Essentials: Data Warehousing",
    "category": "snowflake",
    "description": "Snowflake University issued this badge after DORA, the grading robot, reviewed the full lab. It covers tables, file formats, compute, COPY INTO, and loading both CSV and JSON.",
    "issuer": "Snowflake University",
    "date": "December 17, 2026",
    "image": "/badges/snowflake-hands-on-data-warehouse/badge.png",
    "certificate": "/badges/snowflake-hands-on-data-warehouse/certificate.jpg",
    "techStack": [
      "Snowflake tables",
      "File formats",
      "Compute warehouses",
      "COPY INTO",
      "CSV and JSON",
      "VARIANT",
      "Notebooks",
      "Streamlit"
    ],
    "metrics": [
      {
        "label": "Issued",
        "value": "December 17, 2026"
      },
      {
        "label": "Badge ID",
        "value": "204406520"
      },
      {
        "label": "Account",
        "value": "SYB37032"
      }
    ],
    "highlights": [
      "Issued to Ali Zafar",
      "December 17, 2026",
      "Badge ID 204406520",
      "UNI ID 005jB000008R8mTQAS",
      "Snowflake account SYB37032",
      "Graded by DORA",
      "12 workshop labs checked"
    ],
    "paragraphs": [
      "On December 17, 2026 the workshop closed with a full review of the lab work by DORA. The certificate is explicit about what that means: a Hands-On Badge proves the labs were finished and checked. It is not a proctored certification exam. Both are useful. They are not the same thing, and this page does not pretend they are.",
      "The work happened inside a real Snowflake account (SYB37032). The labs walk through databases, schemas, stages, and virtual warehouses; custom file formats; and COPY INTO for CSV, TSV, pipe-delimited text, and JSON. Nested JSON is queried as VARIANT. The same folder also holds a Snowflake notebook and a small Streamlit app.",
      "Twelve labs passed DORA’s checks. The shield below is the official badge. Under it is the certificate, with the name, the date, and the badge id. The SQL, the sample files, the notebook, and the app are in the GitHub folder linked on this page."
    ],
    "githubUrl": "https://github.com/alizafarsec1/Snowflake_Badges/tree/main/badge1",
    "verifyUrl": "https://achieve.snowflake.com/2945438b-0fef-45e3-a96f-292948694254",
    "meta": "Hands-On Badge · Data Warehouse · Badge ID 204406520"
  },
  {
    "id": "snowflake-hands-on-collaboration-marketplace",
    "title": "Hands-On Essentials: Collaboration & Marketplace",
    "category": "snowflake",
    "description": "Snowflake University issued this badge after DORA, the grading robot, reviewed the full lab. It covers Provider Studio listings, cost estimation, Org Admin account management, UDTFs, and Marketplace collaboration.",
    "issuer": "Snowflake University",
    "date": "December 21, 2026",
    "image": "/badges/snowflake-hands-on-collaboration-marketplace/badge2.png",
    "certificate": "/badges/snowflake-hands-on-collaboration-marketplace/certificate2.jpg",
    "techStack": [
      "Provider Studio listings",
      "Cost estimation & monitoring",
      "Org Admin management",
      "User-Defined Table Functions (UDTF)",
      "Snowflake Marketplace",
      "Data sharing & collaboration",
      "MERGE & VIN slicing",
      "COUNT_IF diagnostics"
    ],
    "metrics": [
      {
        "label": "Issued",
        "value": "December 21, 2026"
      },
      {
        "label": "Badge ID",
        "value": "204896693"
      },
      {
        "label": "Check",
        "value": "CMCW14 · 145/145"
      }
    ],
    "highlights": [
      "Issued to Ali Zafar",
      "December 21, 2026",
      "Badge ID 204896693",
      "UNI ID 005jB000008R8mTQAS",
      "Snowflake accounts SYB37032 / FP75823",
      "Graded by DORA",
      "CMCW14 passed (145/145)"
    ],
    "paragraphs": [
      "On December 21, 2026 the workshop closed with a full review of the lab work by DORA. The certificate is explicit about what that means: a Hands-On Badge proves the labs were finished and checked. It is not a proctored certification exam. Both are useful. They are not the same thing, and this page does not pretend they are.",
      "The work happened across real Snowflake accounts (SYB37032 / FP75823). The labs walk through managing and creating listings via Provider Studio, acting as Org Admin to create and manage accounts, estimating and monitoring Snowflake costs, and building User-Defined Table Functions (UDTFs). It also covers using Marketplace and collaboration tools to cut costs and improve operational efficiency, alongside VIN-slice MERGE enrichment and row-level diagnostics.",
      "Every required DORA check passed, including the CMCW14 test. The shield below is the official badge. Under it is the certificate, with the name, the date, and the badge id. The SQL scripts, complete study notes, and certificate files are in the GitHub folder linked on this page."
    ],
    "githubUrl": "https://github.com/alizafarsec1/Snowflake_Badges/tree/main/badge2",
    "verifyUrl": "https://achieve.snowflake.com/f3707af5-aa47-441e-a6d8-c10e197e6c3a#acc.5uBdjEPF",
    "meta": "Hands-On Badge · Collaboration & Marketplace · Badge ID 204896693"
  }
];
