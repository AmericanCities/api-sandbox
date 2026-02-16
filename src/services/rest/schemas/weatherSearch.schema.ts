import { z } from 'zod';

// https://openweathermap.org/api/one-call-3?collection=one_call_api_3.0&collection=one_call_api_3.0&collection=one_call_api_3.0#parameter

export const OpenWeatherMapSchema = z.object({
  current: z.object({
    temp: z.number(),
  }),
});

export const UiWeatherSchema = OpenWeatherMapSchema.transform((res) => ({
  temp: res.current.temp,
}));

export type UiWeatherSchemaResponse = z.infer<typeof UiWeatherSchema>;
