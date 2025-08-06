// hooks/useRead.ts
import { useQuery, QueryKey, UseQueryOptions } from "@tanstack/react-query";

interface UseReadParams<T> {
   queryKey: QueryKey;
   queryFn: () => Promise<T>;
   options?: UseQueryOptions<T>;
}

export function useRead<T>({ queryKey, queryFn, options }: UseReadParams<T>) {
   return useQuery<T>({
      queryKey,
      queryFn,
      ...options,
   });
}
