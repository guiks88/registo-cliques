import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type InsertClick } from "@shared/routes";

export function useClicks() {
  return useQuery({
    queryKey: [api.clicks.list.path],
    queryFn: async () => {
      const res = await fetch(api.clicks.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch click history");
      return api.clicks.list.responses[200].parse(await res.json());
    },
    // Auto refresh every 2 seconds to see other users' clicks in "real-time"
    refetchInterval: 2000, 
  });
}

export function useRegisterClick() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: InsertClick) => {
      const validated = api.clicks.create.input.parse(data);
      const res = await fetch(api.clicks.create.path, {
        method: api.clicks.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 400) {
           const error = api.clicks.create.responses[400].parse(await res.json());
           throw new Error(error.message);
        }
        throw new Error("Failed to register click");
      }
      
      return api.clicks.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.clicks.list.path] });
    },
  });
}
