// StudyPilot AI is free: every user gets every feature with no usage limits.
// These helpers are kept so existing callers keep working; they always allow.

export interface PlanLimits {
  maxConversations: number | 'unlimited';
  imageAnalysis: boolean;
  voiceInput: boolean;
  exportConversations: boolean;
  customLearningPaths: boolean;
  prioritySupport: boolean;
  apiAccess: boolean;
  teamManagement: boolean;
  analyticsDashboard: boolean;
  customIntegrations: boolean;
  dedicatedSupport: boolean;
}

export interface PlanFeatures {
  name: string;
  limits: PlanLimits;
  features: string[];
  price: string;
  period: string;
}

export const FREE_PLAN: PlanFeatures = {
  name: 'Free',
  limits: {
    maxConversations: 'unlimited',
    imageAnalysis: true,
    voiceInput: true,
    exportConversations: true,
    customLearningPaths: true,
    prioritySupport: true,
    apiAccess: true,
    teamManagement: true,
    analyticsDashboard: true,
    customIntegrations: true,
    dedicatedSupport: true,
  },
  features: [
    'Unlimited AI conversations',
    'Image analysis',
    'Voice input',
    'Export conversations',
    'Learning materials for CBSE Classes 10–12',
  ],
  price: 'Free',
  period: 'forever',
};

export function getPlanFeatures(_plan?: string): PlanFeatures {
  return FREE_PLAN;
}

export function canUseFeature(_plan: string, feature: keyof PlanLimits): boolean {
  return FREE_PLAN.limits[feature] !== false;
}

export function getConversationLimit(_plan?: string): number | 'unlimited' {
  return 'unlimited';
}

export function hasReachedConversationLimit(_plan?: string, _currentUsage?: number): boolean {
  return false;
}

export function getRemainingConversations(_plan?: string, _currentUsage?: number): number | 'unlimited' {
  return 'unlimited';
}
