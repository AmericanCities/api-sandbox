import { getClientCountries } from '@/services/graphql/clients/rsc-countries-client';
import { GetCountriesDocument } from '@/services/graphql/generated/countries/graphql';

export const dynamic = 'force-dynamic'; // optional: to avoid static caching while testing

export default async function RscCountriesPage() {
  const client = getClientCountries();

  const { data } = await client.query({
    query: GetCountriesDocument,
  });

  const countries = data?.countries ?? [];

  return (
    <main style={{ padding: 24 }}>
      <h1>RSC Countries (server-fetched)</h1>
      <p>Rendered on the server via Apollo Client in an RSC.</p>

      <ul>
        {countries.slice(0, 20).map((c) => (
          <li key={c.code}>
            {c.emoji} <strong>{c.name}</strong> — {c.capital ?? '—'} (
            {c.currency ?? '—'})
          </li>
        ))}
      </ul>
    </main>
  );
}
