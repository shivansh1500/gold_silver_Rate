import { useQuery } from '@tanstack/react-query';
import { getMetal } from '../services/api';

export const useMetal = (symbol) => {
  return useQuery({
    queryKey: ['metal', symbol],
    queryFn: async () => {
      const { data } = await getMetal(symbol);
      return data.data;
    },
    enabled: !!symbol,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
};
