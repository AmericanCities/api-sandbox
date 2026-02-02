import type { CodegenConfig } from '@graphql-codegen/cli';

/**
 * This config:
 *  - Treats each endpoint as its own "unit" (schema + documents) to avoid type name collisions
 *  - Emits typed DocumentNodes per endpoint (client preset)
 *  - Lets you import the typed operations directly in your services/components
 
 */

const COUNTRIES_ENDPOINT = 'https://countries.trevorblades.com';
const RICKANDMORTY_ENDPOINT = 'https://rickandmortyapi.com/graphql';

const config: CodegenConfig = {
  // Don’t fail if a folder has no .graphql yet (useful during initial scaffolding)
  ignoreNoDocuments: true,

  // We put schema+documents per-generator so the two APIs are kept separate.
  generates: {
    // ===== Countries API =====
    'src/services/graphql/generated/countries/': {
      schema: [
        {
          [COUNTRIES_ENDPOINT]: {
            // Add headers if your endpoint requires them:
            // headers: { Authorization: `Bearer ${process.env.COUNTRIES_TOKEN}` },
          },
        },
      ],
      documents: ['src/services/graphql/documents/countries/**/*.graphql'],
      preset: 'client', // <- emits typed DocumentNodes + helpers
      plugins: [],
      config: {
        useTypeImports: true,
        enumsAsTypes: true,
        // if your schema uses custom scalars, map them here:
        // scalars: { DateTime: "string", JSON: "Record<string, unknown>" }
      },
    },

    // ===== Rick & Morty API =====
    'src/services/graphql/generated/rickAndMorty/': {
      schema: [
        {
          [RICKANDMORTY_ENDPOINT]: {
            // headers: { Authorization: `Bearer ${process.env.RNM_TOKEN}` },
          },
        },
      ],
      documents: ['src/services/graphql/documents/rickAndMorty/**/*.graphql'],
      preset: 'client',
      plugins: [],
      config: {
        useTypeImports: true,
        enumsAsTypes: true,
      },
    },
  },
};

export default config;
