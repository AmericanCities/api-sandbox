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

  const parsed = UiMovieSearchResponseSchema.safeParse(json);
  if (!parsed.success) {
    console.error('Bad payload from /api/movies/search', {
      title,
      page,
      issues: parsed.error.issues,
    });
    // Throw the ZodError so SWR gets it in `error`
    throw parsed.error;
  }

  return parsed.data;
};
