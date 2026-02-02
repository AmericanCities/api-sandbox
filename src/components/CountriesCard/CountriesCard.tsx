'use client';

import * as React from 'react';
import { useQuery } from '@apollo/client/react';
import { GetCountriesDocument } from '@/services/graphql/generated/countries/graphql';

export function CountriesCard() {
  const { data, loading, error } = useQuery(GetCountriesDocument);

  if (loading) return <p>Loading…</p>;
  if (error) return <p style={{ color: 'crimson' }}>Error: {error.message}</p>;

  const countries = data?.countries ?? [];

  return (
    <div>
      <h2>Client Component Countries (useQuery)</h2>
      <ul>
        {countries.slice(0, 20).map((c) => (
          <li key={c.code}>
            {c.emoji} <strong>{c.name}</strong> — {c.capital ?? '—'}
          </li>
        ))}
      </ul>
    </div>
  );
}
