export interface UserProfile {
  location: string;
  climate: string;
  householdSize: string;
  budget: number;
  threats: string[];
}

export interface KitItem {
  id: string;
  name: string;
  category: string;
  tier: "Tier 1 Life Safety" | "Tier 2 Power & Comms" | "Tier 3 Sustainment";
  estimatedCost: number;
  priority: "Critical" | "Recommended" | "Optional";
  description: string;
  diyAlternative: string;
  acquired?: boolean;
}

export interface GeneratedKit {
  summary: string;
  estimatedTotalCost: number;
  items: KitItem[];
  actionPlan: string[];
}
