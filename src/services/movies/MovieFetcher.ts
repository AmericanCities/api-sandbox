import { MovieResponse } from '@/types/api';

export const getMoviesByName = async (
  title: string,
  page: number
): Promise<MovieResponse> => {
  const res = await fetch(`/api/movies/search?query=${title}&page=${page}`);

  if (!res.ok) throw new Error('Failed to fetch movies');
  return res.json();
};
