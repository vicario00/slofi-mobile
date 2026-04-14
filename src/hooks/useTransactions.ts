import { useMutation, useQueryClient, useInfiniteQuery } from "@tanstack/react-query";
import { create, list } from "../api/transactions";
import { CreateTransactionPayload, PaginatedTransactions } from "../types/transaction";

export function useCreateTransaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateTransactionPayload) => create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
    },
  });
}

export function useTransactionsInfinite() {
  return useInfiniteQuery<PaginatedTransactions, Error>({
    queryKey: ["transactions"],
    queryFn: ({ pageParam = 1 }) => list(pageParam as number),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage.meta.current_page < lastPage.meta.last_page) {
        return lastPage.meta.current_page + 1;
      }
      return undefined;
    },
  });
}
