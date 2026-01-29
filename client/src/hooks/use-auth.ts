import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useUser() {
  return useQuery({
    queryKey: [api.auth.me.path],
    queryFn: async () => {
      const res = await fetch(api.auth.me.path);
      if (!res.ok) {
        // If 404 or other error, assume not logged in for this simple app
        return null;
      }
      return api.auth.me.responses[200].parse(await res.json());
    },
    retry: false,
  });
}
