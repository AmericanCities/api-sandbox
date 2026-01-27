import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';

export async function GET(req: NextRequest) {
  const apiKey = process.env.OWM_APIKEY;
  const baseURL = 'https://api.openweathermap.org/data/2.5/weather';

  const lat = req.nextUrl.searchParams.get('lat') ?? '';
  const lon = req.nextUrl.searchParams.get('lon') ?? '';

  const { data } = await axios.get(baseURL, {
    params: {
      lat: lat,
      lon: lon,
      exclude: 'hourly,mioutely,alerts',
      units: 'imperial',
      appid: apiKey,
    },
    headers: { 'Content-Type': 'application/json' },
  });

  return NextResponse.json(data);
}
