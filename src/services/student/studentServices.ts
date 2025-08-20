import { useRead, useWrite } from "@/lib/reactQuery";

export function usePost() {
   return useRead<{ id: number; title: string }[]>({
      url: "/posts",
      queryKey: ["posts"],
   });
}

export function useRegister() {
   return useWrite<{ id: number; title: string }, Error>({
      url: "/posts",
      method: "POST",
      queryKey: [["posts"]],
   });
}
