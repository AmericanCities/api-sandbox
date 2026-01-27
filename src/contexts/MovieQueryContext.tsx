'use client';
import { MovieQueryContext } from '@/types/api';
import { createContext, useContext, useState } from 'react';

const MovieQueryContext = createContext<MovieQueryContext | undefined>(
  undefined
);

export const MovieQueryProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');

  return (
    <MovieQueryContext.Provider
      value={{
        searchQuery,
        setSearchQuery,
      }}
    >
      {children}
    </MovieQueryContext.Provider>
  );
};

export const useMovieQueryContext = () => {
  const context = useContext(MovieQueryContext);
  if (!context) {
    throw new Error('useMoviewQueryContext must be used within its provider');
  }
  return context;
};
