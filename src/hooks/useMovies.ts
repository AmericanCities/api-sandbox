import useSWR from 'swr';
import { movieKey } from '@/services/rest/swrKeys';
import { getMoviesByName } from '../services/rest/movies/MovieFetcher';

export const useMovies = (title: string | undefined, page: number) => {
  const key = title ? movieKey.search(title, page) : null;

  const { data, error, isLoading } = useSWR(
    key,
    ([, params]) => getMoviesByName(params.title, params.page),
    {
      revalidateIfStale: false,
      revalidateOnFocus: false,
    }
  );

  return {
    movieData: {
      pages: data?.total_pages ?? 0,
      data: data?.results ?? [],
    },
    error,
    isLoading,
  };
};
