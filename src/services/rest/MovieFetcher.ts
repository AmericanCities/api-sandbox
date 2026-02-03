import {
  UiMovieSearchResponseSchema,
  UiMovieSearchResponse,
} from './schemas/movieSearch.schema';

export const getMoviesByName = async (
  title: string,
  page: number
): Promise<UiMovieSearchResponse> => {
  const res = await fetch(`/api/movies/search?query=${title}&page=${page}`);

  if (!res.ok) throw new Error('Failed to fetch movies');

  const json = await res.json();

  // zod validates and transforms
  return UiMovieSearchResponseSchema.parse(json);
};
