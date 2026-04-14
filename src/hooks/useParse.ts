import { useMutation } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { parse } from "../api/transactions";
import { ParseDraft } from "../types/transaction";

export function useParseMutation(onSuccess?: () => void) {
  const router = useRouter();

  return useMutation({
    mutationFn: (rawText: string) => parse(rawText),
    onSuccess: (draft: ParseDraft) => {
      onSuccess?.();
      router.push({
        pathname: "/(app)/register/confirm",
        params: { draft: JSON.stringify(draft) },
      });
    },
  });
}
