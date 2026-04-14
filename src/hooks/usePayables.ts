import { useQuery } from "@tanstack/react-query";
import { listAccounts, listCreditCards } from "../api/accounts";

export function useAccounts() {
  return useQuery({ queryKey: ["accounts"], queryFn: listAccounts });
}

export function useCreditCards() {
  return useQuery({ queryKey: ["creditCards"], queryFn: listCreditCards });
}
