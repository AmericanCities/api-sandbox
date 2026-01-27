'use client';
import { Box, Input, Button } from '@chakra-ui/react';
import styles from './movieCard.module.scss';
import { useRef, useState } from 'react';
import { useMovieQueryContext } from '@/contexts/MovieQueryContext';

const MovieCard = () => {
  const [movieTitle, setMovieTitle] = useState('');
  const { setSearchQuery } = useMovieQueryContext();

  // Tracks the last value that was submitted
  const lastSubmittedSearchRef = useRef<string>('');
  const normalizedSearchTitle = movieTitle.trim();

  const isSearchEmpty = normalizedSearchTitle.length === 0;
  const isSearchUnchanged =
    normalizedSearchTitle === lastSubmittedSearchRef.current;
  const isSearchDisabled = isSearchEmpty || isSearchUnchanged;

  const handleButtonClick = () => {
    if (isSearchDisabled) return;

    setSearchQuery(normalizedSearchTitle);
    lastSubmittedSearchRef.current = normalizedSearchTitle;
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setMovieTitle(event.target.value);
  };

  return (
    <Box
      p='20px'
      borderWidth='1px'
      borderColor='rebeccapurple'
    >
      <h1 className={styles.movieHeader}>Lookup a Movie Title</h1>
      <Input
        p='10px'
        placeholder='e.g. Roger Rabbit'
        variant='outline'
        value={movieTitle}
        onChange={handleInputChange}
      />
      <Button
        mt='25px'
        p='10px'
        colorPalette='blue'
        variant='outline'
        onClick={handleButtonClick}
        disabled={isSearchDisabled}
      >
        Lookup!
      </Button>
    </Box>
  );
};

export default MovieCard;
