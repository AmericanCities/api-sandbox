import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';
export async function GET(req: NextRequest) {
  const apiKey = process.env.OWM_APIKEY;
  const baseURL = 'https://api.openweathermap.org/data/3.0/onecall';

  const lat = req.nextUrl.searchParams.get('lat');
  const lon = req.nextUrl.searchParams.get('lon');

  if (!lat || !lon) {
    return NextResponse.json(
      { error: 'lat and lon are required' },
      { status: 400 }
    );
  }

  const { data } = await axios.get(baseURL, {
    params: {
      lat: lat,
      lon: lon,
      exclude: 'hourly,minutely,alerts',
      units: 'imperial',
      appid: apiKey,
    },
    headers: { 'Content-Type': 'application/json' },
  });

  return NextResponse.json(data);
}
