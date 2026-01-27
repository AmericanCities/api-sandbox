import useSWR from 'swr';
import { getWeather } from '../services/rest/weather/WeatherFetcher';
import { weatherKey } from '@/services/rest/swrKeys';

export const useWeather = (lat: number | undefined, lon: number) => {
  const key = lat ? weatherKey.search(lat, lon) : null;
  const { data, error, isLoading } = useSWR(
    key,
    ([, params]) => getWeather(params.lat, params.lon),
    {
      revalidateIfStale: false,
      revalidateOnFocus: false,
    }
  );

  const weatherData = data?.main.temp;
  return { weatherData, error, isLoading };
};
