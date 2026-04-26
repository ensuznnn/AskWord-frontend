import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (count, error) => {
        if (error?.response?.status === 401) return false;
        if (error?.response?.status === 404) return false;
        if (!error?.response) return count < 2;
        return count < 1;
      },

      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
    },

    mutations: {
      retry: 0,
    },
  },
});
