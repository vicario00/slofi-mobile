import apiClient from "./client";
import { ParseDraft, Transaction, CreateTransactionPayload, PaginatedTransactions } from "../types/transaction";

export async function parse(rawText: string): Promise<ParseDraft> {
  const { data } = await apiClient.post<{ data: ParseDraft }>("/api/transactions/parse", {
    raw_text: rawText,
  });
  return data.data;
}

export async function create(payload: CreateTransactionPayload): Promise<Transaction> {
  const { data } = await apiClient.post<Transaction>("/api/transactions", payload);
  return data;
}

export async function list(page: number = 1): Promise<PaginatedTransactions> {
  const { data } = await apiClient.get<PaginatedTransactions>("/api/transactions", {
    params: { page },
  });
  return data;
}
