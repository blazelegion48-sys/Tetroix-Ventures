/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CapabilityItem, WorkProject, MetricItem } from "./types";

export const BRAND_NAME = "Tetroix";

export const METRICS: MetricItem[] = [
  {
    label: "TEAM SIZE",
    value: "2 Founders",
    subValue: "Focused, custom-built"
  },
  {
    label: "PRODUCT FOCUS",
    value: "Clean Reports",
    subValue: "Beautiful formatting"
  },
  {
    label: "LAYOUT",
    value: "Zero Clutter",
    subValue: "Times New Roman print quality"
  },
  {
    label: "PRINCIPLE",
    value: "No AI Bloat",
    subValue: "Pure verbatim intelligence"
  }
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    title: "Document Architecture",
    description: "Perfect typography, generous white space, and logical flow. Our engine treats every report like a published book chapter.",
    technicalSpec: "Clean HTML & Print-ready PDF formats"
  },
  {
    title: "Verbatim Synthesis",
    description: "Designed strictly to format, clean, and summarize inputs without fabricating facts or adding synthetic intelligence bloat.",
    technicalSpec: "Grounded matching • No synthetic hallucination"
  },
  {
    title: "Focused Layouts",
    description: "Designed for quiet reading. We strip away busy dashboards, gauges, and distraction loops in favor of linear paragraphs.",
    technicalSpec: "Times & Times New Roman defaults"
  },
  {
    title: "Context Digesting",
    description: "Paste unstructured memos, database snippets, or chaotic text blocks and instantly compile them into clean thematic report cards.",
    technicalSpec: "Zero learning curve • Instant structured download"
  }
];

export const WORK_PROJECTS: WorkProject[] = [
  {
    client: "Executive Briefings",
    scale: "Internal Strategy Documents",
    description: "We compile thousands of lines of raw department logs into elegant, print-ready chronological dossiers for board review.",
    impactLabel: "NOISE REDUCTION",
    impactValue: "-90% Filler"
  },
  {
    client: "Technical Audits",
    scale: "Engineering Post-Mortems",
    description: "Translating messy stack-traces and timeline events into clear, beautifully structured, easy-to-read incident timelines.",
    impactLabel: "TIME-TO-READ",
    impactValue: "3 minutes avg."
  },
  {
    client: "Research Digests",
    scale: "Market Intelligence Reviews",
    description: "Formatting dense research notes and external files into clean, readable literature summaries with complete source notes.",
    impactLabel: "CLARITY INDEX",
    impactValue: "Pure focus"
  }
];

export const ABOUT_STORY = {
  philosophy: "We believe the world has enough complex dashboards. We build distraction-free reports that help you read, think, and decide.",
  foundingText: "Tetroix is a specialized reporting tool built by a tiny team of two founders. We don't build banks, physical credit cards, or over-hyped AI protocols. We turn chaotic text and log files into immaculate, pure reports.",
  values: [
    { title: "Two-Person Craft", desc: "No executive boards, no marketing layers. We edit the code ourselves and focus entirely on your quiet reading experiences." },
    { title: "Absolute Minimalist", desc: "No flashes, no animated charts. Just high-density, beautifully spaced Times New Roman typography." },
    { title: "Grounded Synthesis", desc: "Report generation that stays 100% faithful to the facts you give it—absolutely zero creative hallucination." }
  ]
};

export interface CompilerTemplate {
  name: string;
  rawType: string;
  rawInput: string;
  outputTitle: string;
  outputCitation: string;
  outputBody: string;
}

export const COMPILER_TEMPLATES: CompilerTemplate[] = [
  {
    name: "Unstructured Team Meeting",
    rawType: "CHAT LOG",
    rawInput: "helena [2:11 PM]: okay we must prune all the extra button outlines from the top menu, user wants it 100% minimalist. Thorne: yeah they said 'no banks, no credits'. lets just offer the print report compiler. helena: exactly, so let's set margins to 48px matching print layout.",
    outputTitle: "Section I: Interface Minimalism Rules",
    outputCitation: "Compiled from internal architecture design logs • Zurich Core Team",
    outputBody: "The interface layout shall avoid complex navigation tabs, badges, or banking motifs. Development priorities specify a single-viewport container with symmetrical margins matching 48px baseline grids. Content focuses purely on pristine generated print structures."
  },
  {
    name: "System Incident Report",
    rawType: "UNFORMATTED SHEETS",
    rawInput: "Incident: #1098; Date: 2026-06-01. Cause: db query timeout, excessive dashboard logs. Solution: removed flashy graph sockets, switched to static text elements.",
    outputTitle: "Section II: Incident Mitigation Report",
    outputCitation: "Technical Audit Digest • Operational Incident #1098",
    outputBody: "Sloppy dashboard log pools triggered system queries overload, resulting in temporary transaction timeouts. The incident was mitigated by purging active WebSocket graph charts and defaulting to static text-based layout renders."
  },
  {
    name: "Executive Strategy Draft",
    rawType: "SCRIP MEMO",
    rawInput: "Market strategy notes: We need to pitch clean reports to clients who are tired of noise. Enterprise managers do not need more gauges. They want linear documents they can print on physical paper.",
    outputTitle: "Section III: Product Value Proposition",
    outputCitation: "Market Alignment and Core Product Principles Memo",
    outputBody: "Enterprise management teams are facing severe data widget fatigue. The product value proposition builds on this reality by delivering clean, sequential linear report cards styled exclusively for print. There are no gauges, complex lines, or graphics."
  }
];
