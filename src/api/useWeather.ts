import { useQuery } from '@tanstack/react-query';
import { getCurrentWeather, searchCity } from './weather';

export function useCityWeather(name: string) {
  const cityName = name.trim().toLowerCase();
  const query = useQuery({
    queryKey: ['weather', cityName],
    queryFn: async ({ signal }) => {
      const city = await searchCity(cityName, signal);
      const weather = await getCurrentWeather(city.latitude, city.longitude, signal);
      return { city, weather };
    },
    staleTime: 5 * 60 * 1000,
    // Let offline searches reach the screen's error and Retry state.
    networkMode: 'always',
    retry: (count, error) => error.message !== 'City not found' && count < 2,
  });

  return {
    data: query.data,
    error: query.error,
    isPending: query.isPending,
    isFetching: query.isFetching,
    isRefetching: query.isRefetching,
    refetch: async () => { await query.refetch(); },
  };
}
