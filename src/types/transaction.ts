export interface ParseDraft {
  amount: number | null;
  type: "income" | "expense";
  description: string;
  merchant: string | null;
  transacted_at: string; // ISO 8601 — campo real del backend
  notes: string | null;
  suggested_category_slug: string | null;
  requires_confirmation: boolean;
  confidence: number; // 0–1
  inferred_payable_type: "account" | "credit_card" | null;
  inferred_payable_id: number | null;
}

export interface Transaction {
  id: number;
  amount: number;
  type: "income" | "expense";
  description: string;
  merchant: string | null;
  transacted_at: string; // ISO 8601
  notes: string | null;
  category: { id: number; name: string; slug: string } | null;
  payable_type: "account" | "credit_card" | null;
  payable_id: number | null;
}

export interface CreateTransactionPayload {
  amount: number;
  type: "income" | "expense";
  description: string;
  merchant?: string | null;
  transacted_at: string;
  notes?: string | null;
  payable_type?: "account" | "credit_card" | null;
  payable_id?: number | null;
}

export interface Account {
  id: number;
  name: string;
  type: string;
  balance: number;
  currency: string;
}

export interface CreateAccountPayload {
  name: string;
  type: "cash" | "checking" | "savings" | "investment";
  balance: number;
  currency: string;
}

export interface CreditCard {
  id: number;
  name: string;
  last_four: string;
  cutoff_day: number;
  payment_grace_days: number;
  payment_due_date: string; // ISO 8601 datetime UTC — ej: "2026-04-28T00:00:00.000000Z"
  credit_limit: number;
  currency: string;
}

export interface CreateCreditCardPayload {
  name: string;
  last_four: string;
  cutoff_day: number;
  payment_grace_days: number;
  credit_limit: number;
  currency: string;
}

export interface PaginatedTransactions {
  data: Transaction[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
  links: {
    next: string | null;
    prev: string | null;
  };
}
