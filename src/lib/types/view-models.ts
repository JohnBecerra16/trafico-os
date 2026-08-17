export type CampaignStatus = "active" | "paused" | "closed";
export type ReportStatus = "preliminary" | "final";
export type MetricTone = "neutral" | "positive" | "warning";
export type LeadStage =
  | "reported"
  | "verified"
  | "prospect"
  | "customer"
  | "discarded";
export type AttributionConfidence =
  | "confirmed"
  | "high"
  | "probable"
  | "estimated"
  | "unattributed";

export interface KpiViewModel {
  label: string;
  value: string;
  context: string;
  change?: string;
  tone?: MetricTone;
}

export interface CampaignSummaryViewModel {
  id: string;
  name: string;
  objective: string;
  ownerLabel: string;
  periodLabel: string;
  status: CampaignStatus;
  reportStatus: ReportStatus;
  spend: number;
  grossRevenue: number;
  refundAmount: number;
  netRevenue: number;
  reportedLeads: number;
  verifiedLeads: number;
  whatsappClicks: number;
  whatsappEntries: number;
  attendees: number;
  checkoutStarts: number;
  sales: number;
  dataCoverage: number;
}

export interface AdPerformanceViewModel {
  id: string;
  campaignId: string;
  name: string;
  format: string;
  hookLabel: string;
  spend: number;
  impressions: number;
  clicks: number;
  reportedLeads: number;
  verifiedLeads: number;
  sales: number;
  netRevenue: number;
  ctr: number;
  cpl: number;
  reading: string;
}

export interface DailyMetricViewModel {
  campaignId: string;
  dateLabel: string;
  spend: number;
  reportedLeads: number;
  verifiedLeads: number;
  sales: number;
}

export interface LeadViewModel {
  id: string;
  campaignId: string;
  displayName: string;
  contactHint: string;
  sourceLabel: string;
  stage: LeadStage;
  evidenceLabel: string;
}

export interface SaleViewModel {
  id: string;
  campaignId: string | null;
  leadId: string | null;
  amount: number;
  dateLabel: string;
  confidence: AttributionConfidence;
  evidenceLabel: string;
}

export interface RefundViewModel {
  id: string;
  saleId: string;
  amount: number;
  dateLabel: string;
  kind: "partial" | "total";
}

export interface LearningViewModel {
  id: string;
  campaignId: string;
  category: "repeat" | "stop" | "test" | "objection" | "operation";
  title: string;
  detail: string;
  evidenceLabel: string;
}

export interface FunnelStageViewModel {
  label: string;
  value: number;
  context: string;
  confidence: "observed" | "verified" | "estimated";
}

export interface CampaignDetailViewModel {
  campaign: CampaignSummaryViewModel;
  funnel: FunnelStageViewModel[];
  ads: AdPerformanceViewModel[];
  learnings: LearningViewModel[];
  questions: string[];
}

export interface ClosingReportViewModel {
  id: string;
  campaignId: string;
  campaignName: string;
  status: ReportStatus;
  periodLabel: string;
  generatedLabel: string;
  dataCoverage: number;
  spend: number;
  grossRevenue: number;
  refundAmount: number;
  netRevenue: number;
  reportedLeads: number;
  verifiedLeads: number;
  sales: number;
  observations: string[];
  risks: string[];
  nextQuestions: string[];
}
