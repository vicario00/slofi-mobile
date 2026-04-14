import apiClient from "./client";
import { Account, CreditCard, CreateAccountPayload, CreateCreditCardPayload } from "../types/transaction";

export async function listAccounts(): Promise<Account[]> {
  const { data } = await apiClient.get<{ data: Account[] }>("/api/accounts");
  return data.data;
}

export async function listCreditCards(): Promise<CreditCard[]> {
  const { data } = await apiClient.get<{ data: CreditCard[] }>("/api/credit-cards");
  return data.data;
}

export async function createAccount(payload: CreateAccountPayload): Promise<Account> {
  const { data } = await apiClient.post<{ data: Account }>("/api/accounts", payload);
  return data.data;
}

export async function createCreditCard(payload: CreateCreditCardPayload): Promise<CreditCard> {
  const { data } = await apiClient.post<{ data: CreditCard }>("/api/credit-cards", payload);
  return data.data;
}
