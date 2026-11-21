// Shapes mirror the generated *View / domain classes (see gen/web's
// ListXxx.tsx / EditXxx.tsx doc comments) -- same REST contract, hand-typed
// here instead of regenerated.

export interface EnumOption {
  id: number;
  rwkString: string;
}

export interface Customer {
  id: number;
  name: string;
  industry: string | null;
  annual_revenue: number | null;
  created_date: string | null;
  is_active: number;
  created_by: string;
  last_updated: string;
  last_updated_by: string;
  txn_id: number;
}
export type CustomerView = Customer;

export interface Contact {
  id: number;
  customer_id: number;
  first_name: string;
  last_name: string;
  email: string | null;
  phone: string | null;
  title: string | null;
  is_active: number;
  created_by: string;
  last_updated: string;
  last_updated_by: string;
  txn_id: number;
}
export interface ContactView extends Contact {
  customer_name: string;
}

export interface Opportunity {
  id: number;
  customer_id: number;
  name: string;
  stage_id: number;
  amount: number | null;
  close_date: string | null;
  is_active: number;
  created_by: string;
  last_updated: string;
  last_updated_by: string;
  txn_id: number;
}
export interface OpportunityView extends Opportunity {
  customer_name: string;
  stage_name: string;
}

export interface Activity {
  id: number;
  contact_id: number;
  activity_type_id: number;
  notes: string | null;
  activity_date: string;
  is_active: number;
  created_by: string;
  last_updated: string;
  last_updated_by: string;
  txn_id: number;
}
export interface ActivityView extends Activity {
  contact_customer_id: number;
  contact_first_name: string;
  contact_last_name: string;
  activity_type_name: string;
}

export interface OpportunityStage {
  id: number;
  name: string;
  is_active: number;
  created_by: string;
  last_updated: string;
  last_updated_by: string;
  txn_id: number;
}
export type OpportunityStageView = OpportunityStage;

export interface ActivityType {
  id: number;
  name: string;
  is_active: number;
  created_by: string;
  last_updated: string;
  last_updated_by: string;
  txn_id: number;
}
export type ActivityTypeView = ActivityType;
