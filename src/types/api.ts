// QUERY CONTEXT INTERFACES --------------------
export interface MovieQueryContext {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export interface WeatherQueryContext {
  longitude: number;
  setlongitude: (lon: number) => void;
  latitude: number;
  setlatitude: (lat: number) => void;
}
