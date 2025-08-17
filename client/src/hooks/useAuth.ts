import { useQuery } from "@tanstack/react-query";

export interface AuthUser {
  id: string;
  username: string;
  role: "doctor" | "patient" | "admin";
  createdAt: string;
}

export function useAuth() {
  return useQuery({
    queryKey: ["me"],
    queryFn: async (): Promise<AuthUser> => {
      const res = await fetch("/api/me", { credentials: "include" });
      if (!res.ok) throw new Error("unauthorized");
      return res.json();
    },
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}