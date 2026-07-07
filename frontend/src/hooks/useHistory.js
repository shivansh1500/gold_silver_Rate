import { useQuery } from '@tanstack/react-query';
import { getHistory } from '../services/api';

export const useHistory = (symbol, period = '7d') => {
  return useQuery({
    queryKey: ['history', symbol, period],
    queryFn: async () => {
      const { data } = await getHistory(symbol, period);
      return data.data;
    },
    enabled: !!symbol,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
};
