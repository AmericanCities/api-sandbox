// API INTERFACES --------------------
export interface MovieResponse {
  page: number;
  results: [
    {
      id: number;
      overview: string;
      title: string;
      release_date: string;
    }
  ];
  total_pages: number;
  total_results: number;
}

export interface WeatherResponse {
  coord: {
    lon: number;
    lat: number;
  };
  weather: [
    {
      id: number;
      main: string;
      description: string;
      icon: string;
    }
  ];
  base: string;
  main: {
    temp: string;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    preassure: number;
    humidity: number;
    sea_level: number;
    grnd_level: number;
  };
  visibility: number;
}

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
