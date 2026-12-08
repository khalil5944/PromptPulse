export interface Engineer {
  id: number;
  fullName: string;
  team: string;
  monthlyTokenLimit: number;
  active: boolean;
}

export interface AIModel {
  id: number;
  provider: string;
  modelName: string;
  active: boolean;
}

export interface Usage {
  id: number;
  engineerName: string;
  modelName: string;
  inputTokens: number;
  outputTokens: number;
  purpose: string;
  usedAt: string;
}

export interface Quota {
  engineerId: number;
  engineerName: string;
  monthlyTokenLimit: number;
  tokensUsed: number;
  remainingTokens: number;
  usagePercentage: number;
  status: string;
}
