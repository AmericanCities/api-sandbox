import MovieCard from '../components/MovieCard/MovieCard';
import { Grid, GridItem, Box } from '@chakra-ui/react';
import styles from './page.module.css';
import MovieTable from '../components/MovieTable/MovieTable';
import WeatherCard from '../components/WeatherCard/WeatherCard';
import { MovieQueryProvider } from '@/contexts/MovieQueryContext';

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
              <MovieCard></MovieCard>
            </GridItem>
            <GridItem colSpan={3}>
              <MovieTable></MovieTable>
            </GridItem>
          </Grid>
        </MovieQueryProvider>
        <WeatherCard></WeatherCard>
        <Box background='tomato'>Firebase Goes Here</Box>
      </main>
    </div>
  );
}
