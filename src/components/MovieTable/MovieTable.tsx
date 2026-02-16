'use client';
import { useState } from 'react';
import { useMovieQueryContext } from '@/contexts/MovieQueryContext';
import { useMovies } from '@/hooks/useMovies';
import { Box, Table } from '@chakra-ui/react';
import Pager from '../Pager/Pager';

const MovieTable = () => {
  const { searchQuery } = useMovieQueryContext();
  const [currentPage, setCurrentPage] = useState(1);

  const { movieData, error, isLoading } = useMovies(searchQuery, currentPage);

  if (!searchQuery || isLoading) return null;

  if (error) return <p>Could not load movies</p>;

  return (
    <Box
      p='20px'
      borderWidth='1px'
      borderColor='rebeccapurple'
    >
      <Table.ScrollArea
        borderWidth='1px'
        rounded='md'
        height='350px'
        width='1100px'
      >
        <Table.Root
          size='md'
          interactive
        >
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeader minW='150px'>Title</Table.ColumnHeader>
              <Table.ColumnHeader minW='100px'>Release Date</Table.ColumnHeader>
              <Table.ColumnHeader> Plot</Table.ColumnHeader>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {movieData.data.map((movie) => (
              <Table.Row key={movie.id}>
                <Table.Cell>{movie.title}</Table.Cell>
                <Table.Cell>{movie.releaseYear}</Table.Cell>
                <Table.Cell>{movie.overview}</Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      </Table.ScrollArea>
      <Pager
        totalPages={movieData.pages}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      ></Pager>
    </Box>
  );
};

export default MovieTable;
