import MovieCard from '../components/MovieCard/MovieCard';
import { Grid, GridItem, Box } from '@chakra-ui/react';
import styles from './page.module.css';
import MovieTable from '../components/MovieTable/MovieTable';
import WeatherCard from '../components/WeatherCard/WeatherCard';
import { MovieQueryProvider } from '@/contexts/MovieQueryContext';
import { WeatherContextProvider } from '@/contexts/WeatherQueryContext';
import { CountriesCard } from '@/components/CountriesCard/CountriesCard';

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>SWR Demo</h1>
        <MovieQueryProvider>
          <Grid
            templateColumns='repeat(4, 1fr)'
            gap='50px'
          >
            <GridItem colSpan={1}>
              <MovieCard />
            </GridItem>
            <GridItem colSpan={3}>
              <MovieTable />
            </GridItem>
          </Grid>
        </MovieQueryProvider>
        <WeatherContextProvider>
          <WeatherCard />
        </WeatherContextProvider>

        <Box background='tomato'>GraphQL</Box>

        {/* <PreloadQueryCountries query={GetCountriesDocument}>
        <CountriesCard />
      </PreloadQueryCountries> */}

        <CountriesCard />
      </main>
    </div>
  );
}
