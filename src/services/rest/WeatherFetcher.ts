import {
  UiWeatherSchema,
  UiWeatherSchemaResponse,
} from './schemas/weatherSearch.schema';

export const getWeather = async (
  lat: number,
  lon: number
): Promise<UiWeatherSchemaResponse> => {
  const res = await fetch(`/api/weather?lat=${lat}&lon=${lon}`);

  if (!res.ok) throw new Error('Failed to fetch weather');

  const json = await res.json();
  const parsed = UiWeatherSchema.safeParse(json);
  if (!parsed.success) {
    console.error('Bad payload from /api/weather', {
      lat,
      lon,
      issues: parsed.error.issues,
    });
    // Throw the ZodError so SWR gets it in `error`
    throw parsed.error;
  }

  return parsed.data;
};
