type OrgPlanType = {
  id: number;
  name: string;
  description: string;
};

export const orgPlanList: OrgPlanType[] = [
  { id: 1, name: 'Trial', description: 'Trial' },
  { id: 2, name: 'Free', description: 'Free' },
  { id: 3, name: 'Standard', description: 'Standard' },
  { id: 4, name: 'Premium', description: 'Premium' },
];
