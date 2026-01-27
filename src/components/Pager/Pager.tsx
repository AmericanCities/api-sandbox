'use client';
import { Box, Button } from '@chakra-ui/react';
import styles from './pager.module.scss';

type PagerProps = {
  totalPages: number | undefined;
  currentPage: number;
  setCurrentPage: (page: number) => void;
};

const Pager: React.FC<PagerProps> = ({
  totalPages,
  currentPage,
  setCurrentPage,
}) => {
  const handleNextPage = () => {
    setCurrentPage(currentPage + 1);
  };

  const handlePrevPage = () => {
    setCurrentPage(currentPage - 1);
  };

  return (
    <div className={styles.pagination}>
      <Box p='6px'>{currentPage}</Box>
      {totalPages && currentPage < totalPages && (
        <Button
          p='10px'
          colorPalette='blue'
          variant='outline'
          onClick={handleNextPage}
        >
          Next Page
        </Button>
      )}
      {currentPage !== 1 && (
        <Button
          p='10px'
          colorPalette='blue'
          variant='outline'
          onClick={handlePrevPage}
        >
          Previous Page
        </Button>
      )}
    </div>
  );
};

export default Pager;
