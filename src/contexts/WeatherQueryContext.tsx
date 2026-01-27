'use client';
import { WeatherQueryContext } from '@/types/api';
import { createContext, useContext, useState } from 'react';

const WeatherQueryContext = createContext<WeatherQueryContext | undefined>(
  undefined
);

export const WeatherContextProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [longitude, setlongitude] = useState<number>(-73.1182);
  const [latitude, setlatitude] = useState<number>(43.4828);

  return (
    <WeatherQueryContext.Provider
      value={{
        longitude,
        setlongitude,
        latitude,
        setlatitude,
      }}
    >
      {children}
    </WeatherQueryContext.Provider>
  );
};

export const useWeatherQueryContext = () => {
  const context = useContext(WeatherQueryContext);
  if (!context) {
    throw new Error('useWeatherQueryContext must be used within its provider');
  }
  return context;
};
