import { HttpLink } from '@apollo/client';
import {
  registerApolloClient,
  ApolloClient,
  InMemoryCache,
} from '@apollo/client-integration-nextjs';

// ref: https://github.com/apollographql/apollo-client-integrations/tree/main/packages/nextjs#in-rsc

export const {
  getClient: getClientRickAndMorty,
  query: queryRickAndMorty,
  PreloadQuery: PreloadQueryRickAndMorty,
} = registerApolloClient(() => {
  return new ApolloClient({
    cache: new InMemoryCache(),
    link: new HttpLink({
      // this needs to be an absolute url, as relative urls cannot be used in SSR
      uri: 'https://rickandmortyapi.com/graphql',
      fetchOptions: {
        // you can pass additional options that should be passed to `fetch` here,
        // e.g. Next.js-related `fetch` options regarding caching and revalidation
        // see https://nextjs.org/docs/app/api-reference/functions/fetch#fetchurl-options
      },
    }),
  });
});
