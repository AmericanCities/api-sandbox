import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';

export async function GET(req: NextRequest) {
  const token = process.env.TMDB_TOKEN;

  const title = req.nextUrl.searchParams.get('query') ?? '';
  const page = req.nextUrl.searchParams.get('page') ?? '1';

  const { data } = await axios.get(
    'https://api.themoviedb.org/3/search/movie',
    {
      params: { include_adult: false, query: title, language: 'en-US', page },
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  return NextResponse.json(data);
}
