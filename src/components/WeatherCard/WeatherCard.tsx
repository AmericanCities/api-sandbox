'use client';

import { useWeatherQueryContext } from '@/contexts/WeatherQueryContext';
import { useWeather } from '@/hooks/useWeather';
import { Box } from '@chakra-ui/react';

const WeatherCard = () => {
  const { latitude, longitude } = useWeatherQueryContext();
  const { weatherData, error, isLoading } = useWeather(latitude, longitude);

  if (error) return <p>Failed to get weather</p>;

  if (!latitude || isLoading) return;

  return (
    <Box
      p='20px'
      borderWidth='1px'
      borderColor='rebeccapurple'
    >
      Current Weather in Middletown Springs: {weatherData}&#176;F
    </Box>
  );
};

export default WeatherCard;
