export const movieKey = {
  search: (title: string, page: number) => ['movie', { title, page }] as const,
};

export const weatherKey = {
  search: (lat: number, lon: number) => ['weather', { lat, lon }] as const,
};
