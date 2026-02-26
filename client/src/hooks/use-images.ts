import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

export function useImages() {
  return useQuery({
    queryKey: [api.images.list.path],
    queryFn: async () => {
      const res = await fetch(api.images.list.path, { credentials: "include" });
      if (res.status === 401) throw new Error("Unauthorized");
      if (!res.ok) throw new Error("Failed to fetch images");
      return api.images.list.responses[200].parse(await res.json());
    },
  });
}

export function useImage(id: number) {
  return useQuery({
    queryKey: [api.images.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.images.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch image");
      return api.images.get.responses[200].parse(await res.json());
    },
  });
}

export function useCreateImage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ file, style }: { file: File; style: string }) => {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("style", style);

      const res = await fetch(api.images.create.path, {
        method: api.images.create.method,
        body: formData,
        credentials: "include",
      });
      
      if (res.status === 429) {
        const error = await res.json();
        throw new Error(error.message || "Rate limit exceeded");
      }
      if (!res.ok) throw new Error("Failed to create image");
      
      return api.images.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.images.list.path] });
      queryClient.invalidateQueries({ queryKey: [api.profile.get.path] }); // Update generation count
    },
  });
}

export function useDeleteImage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.images.delete.path, { id });
      const res = await fetch(url, {
        method: api.images.delete.method,
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to delete image");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.images.list.path] });
    },
  });
}
