import { z } from 'zod';

/**
 * TMDB movie item returned from /search/movie
 */
export const TmdbMovieSearchResultSchema = z.object({
  adult: z.boolean(),
  backdrop_path: z.string().nullable(),
  genre_ids: z.array(z.number()),
  id: z.number(),
  original_language: z.string(),
  original_title: z.string(),
  overview: z.string(),
  popularity: z.number(),
  poster_path: z.string().nullable(),
  release_date: z.string().optional().or(z.literal('')),
  title: z.string(),
  video: z.boolean(),
  vote_average: z.number(),
  vote_count: z.number(),
});

export const TmdbMovieSearchResponseSchema = z.object({
  page: z.number(),
  total_pages: z.number(),
  total_results: z.number(),
  results: z.array(TmdbMovieSearchResultSchema),
});

export type TmdbMovieSearchResult = z.infer<typeof TmdbMovieSearchResultSchema>;

export type TmdbMovieSearchResponse = z.infer<
  typeof TmdbMovieSearchResponseSchema
>;

export const UiMovieSchema = TmdbMovieSearchResultSchema.transform((movie) => ({
  id: movie.id,
  title: movie.title,
  overview: movie.overview,
  releaseYear: movie.release_date ? movie.release_date.slice(0, 4) : null,
}));

export const UiMovieSearchResponseSchema =
  TmdbMovieSearchResponseSchema.transform((response) => ({
    page: response.page,
    totalPages: response.total_pages,
    totalResults: response.total_results,
    results: response.results.map((movie) => ({
      id: movie.id,
      title: movie.title,
      overview: movie.overview,
      releaseYear: movie.release_date ? movie.release_date.slice(0, 4) : null,
    })),
  }));

export type UiMovieSearchResponse = z.infer<typeof UiMovieSearchResponseSchema>;
