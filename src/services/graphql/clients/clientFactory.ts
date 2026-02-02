import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';

export type GraphqlEndpointKey = 'countries' | 'rickAndMorty';

const endpointMap: Record<GraphqlEndpointKey, string> = {
  countries: 'https://countries.trevorblades.com',
  rickAndMorty: 'https://rickandmortyapi.com/graphql',
};

export const createClient = (endpoint: GraphqlEndpointKey) =>
  new ApolloClient({
    link: new HttpLink({
      uri: endpointMap[endpoint],
    }),
    cache: new InMemoryCache(),
  });
