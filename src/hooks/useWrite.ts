// hooks/useWrite.ts
import { useMutation, UseMutationOptions } from "@tanstack/react-query";

interface UseWriteParams<TData, TVariables> {
   mutationFn: (variables: TVariables) => Promise<TData>;
   options?: UseMutationOptions<TData, unknown, TVariables>;
}

export function useWrite<TData, TVariables>({ mutationFn, options }: UseWriteParams<TData, TVariables>) {
   return useMutation<TData, unknown, TVariables>({
      mutationFn,
      ...options,
   });
}
