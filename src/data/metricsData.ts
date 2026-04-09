// SE Quality Metrics for Government Transparency
// Applying ISO/IEC 25010 Software Quality Model to RTI responses

export interface TransparencyMetric {
  authority: string;
  responseLatency: number; // days to respond (analogous to API latency)
  completeness: number; // % of questions fully answered (test coverage)
  specConformance: number; // % compliance with RTI Act 2005 sections (spec conformance)
  overallScore: number; // composite transparency quality score
}

export const TRANSPARENCY_METRICS: TransparencyMetric[] = [
  { authority: "Min. of Finance", responseLatency: 22, completeness: 72, specConformance: 78, overallScore: 74 },
  { authority: "Min. of Health", responseLatency: 18, completeness: 76, specConformance: 82, overallScore: 79 },
  { authority: "Min. of Education", responseLatency: 25, completeness: 68, specConformance: 74, overallScore: 70 },
  { authority: "MCD Delhi", responseLatency: 28, completeness: 60, specConformance: 65, overallScore: 62 },
  { authority: "Min. of Railways", responseLatency: 20, completeness: 75, specConformance: 80, overallScore: 77 },
  { authority: "Min. of Home", responseLatency: 30, completeness: 55, specConformance: 60, overallScore: 58 },
  { authority: "BMC Mumbai", responseLatency: 26, completeness: 65, specConformance: 70, overallScore: 67 },
  { authority: "Min. of Environment", responseLatency: 24, completeness: 70, specConformance: 72, overallScore: 71 },
  { authority: "DoT", responseLatency: 19, completeness: 78, specConformance: 84, overallScore: 80 },
  { authority: "Karnataka PWD", responseLatency: 27, completeness: 62, specConformance: 68, overallScore: 64 },
];

export interface MonthlyTrend {
  month: string;
  avgLatency: number;
  avgCompleteness: number;
  avgConformance: number;
  totalRequests: number;
}

export const MONTHLY_TRENDS: MonthlyTrend[] = [
  { month: "Oct 2024", avgLatency: 26, avgCompleteness: 62, avgConformance: 68, totalRequests: 1240 },
  { month: "Nov 2024", avgLatency: 25, avgCompleteness: 64, avgConformance: 70, totalRequests: 1380 },
  { month: "Dec 2024", avgLatency: 24, avgCompleteness: 66, avgConformance: 71, totalRequests: 1150 },
  { month: "Jan 2025", avgLatency: 23, avgCompleteness: 68, avgConformance: 73, totalRequests: 1420 },
  { month: "Feb 2025", avgLatency: 22, avgCompleteness: 70, avgConformance: 75, totalRequests: 1560 },
  { month: "Mar 2025", avgLatency: 21, avgCompleteness: 72, avgConformance: 76, totalRequests: 1680 },
];

// SE Quality dimensions mapped to RTI (ISO/IEC 25010 mapping)
export const QUALITY_DIMENSIONS = [
  {
    seDimension: "Response Time (Latency)",
    rtiMapping: "Days to receive RTI response",
    benchmark: "≤ 30 days as per RTI Act Section 7(1)",
    icon: "clock",
  },
  {
    seDimension: "Completeness (Coverage)",
    rtiMapping: "% of requested information actually provided",
    benchmark: "100% of requested information points addressed",
    icon: "check-circle",
  },
  {
    seDimension: "Spec Conformance",
    rtiMapping: "Compliance with RTI Act 2005 sections & procedures",
    benchmark: "Full compliance with Sections 4, 7, 8, 19",
    icon: "shield-check",
  },
  {
    seDimension: "Reliability",
    rtiMapping: "Consistency of response quality across requests",
    benchmark: "< 10% variance in quality scores",
    icon: "activity",
  },
];
