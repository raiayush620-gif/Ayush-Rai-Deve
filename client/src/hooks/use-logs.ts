import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type AnalyzeEnergyRequest, type AnalyzeEnergyResponse } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useHistory() {
  return useQuery({
    queryKey: [api.logs.list.path],
    queryFn: async () => {
      const res = await fetch(api.logs.list.path);
      if (res.status === 401) return null; // Handle unauthorized gracefully
      if (!res.ok) throw new Error("Failed to fetch history");
      return api.logs.list.responses[200].parse(await res.json());
    },
  });
}

export function useLatestLog() {
  return useQuery({
    queryKey: [api.logs.getLatest.path],
    queryFn: async () => {
      const res = await fetch(api.logs.getLatest.path);
      if (res.status === 401) return null;
      if (!res.ok) throw new Error("Failed to fetch latest log");
      const data = await res.json();
      // Handle optional response
      if (!data) return null;
      return api.logs.getLatest.responses[200].parse(data);
    },
  });
}

export function useAnalyzeEnergy() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: AnalyzeEnergyRequest) => {
      const res = await fetch(api.logs.create.path, {
        method: api.logs.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        if (res.status === 401) {
          throw new Error("Please log in to analyze your energy");
        }
        const error = await res.json();
        throw new Error(error.message || "Failed to analyze energy");
      }

      return api.logs.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.logs.list.path] });
      queryClient.invalidateQueries({ queryKey: [api.logs.getLatest.path] });
      toast({
        title: "Analysis Complete",
        description: "Your energy insights are ready.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Analysis Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
