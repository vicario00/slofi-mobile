import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { listAccounts, listCreditCards, createAccount, createCreditCard } from "../api/accounts";
import { CreateAccountPayload, CreateCreditCardPayload } from "../types/transaction";

export function useAccounts() {
  return useQuery({ queryKey: ["accounts"], queryFn: listAccounts });
}

export function useCreditCards() {
  return useQuery({ queryKey: ["creditCards"], queryFn: listCreditCards });
}

export function useCreateAccount() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateAccountPayload) => createAccount(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["accounts"] });
    },
  });
}

export function useCreateCreditCard() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateCreditCardPayload) => createCreditCard(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["creditCards"] });
    },
  });
}
