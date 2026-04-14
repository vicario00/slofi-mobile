import apiClient from "./client";
import { Account, CreditCard } from "../types/transaction";

export async function listAccounts(): Promise<Account[]> {
  const { data } = await apiClient.get<{ data: Account[] }>("/api/accounts");
  return data.data;
}

export async function listCreditCards(): Promise<CreditCard[]> {
  const { data } = await apiClient.get<{ data: CreditCard[] }>("/api/credit-cards");
  return data.data;
}
