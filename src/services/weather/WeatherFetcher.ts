import { WeatherResponse } from '@/types';

export const getWeather = async (
  lat: number,
  lon: number
): Promise<WeatherResponse> => {
  const res = await fetch(`/api/weather?lat=${lat}&lon=${lon}`);

  if (!res.ok) throw new Error('Failed to fetch weather');
  return res.json();
};
