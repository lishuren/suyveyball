import React from 'react';
import { Box, Rating, Typography } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import { Question } from '@/types/survey';

interface RatingQuestionProps {
  question: Question;
  value: number;
  onChange: (value: number) => void;
}

const labels: { [index: number]: string } = {
  1: 'Poor',
  2: 'Fair',
  3: 'Good',
  4: 'Very Good',
  5: 'Excellent',
};

export const RatingQuestion: React.FC<RatingQuestionProps> = ({
  question,
  value,
  onChange,
}) => {
  const [hover, setHover] = React.useState(-1);
  const maxValue = question.maxValue || 5;

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        py: 3,
      }}
    >
      <Rating
        name={`rating-${question.id}`}
        value={value || 0}
        max={maxValue}
        onChange={(_, newValue) => {
          if (newValue !== null) onChange(newValue);
        }}
        onChangeActive={(_, newHover) => setHover(newHover)}
        size="large"
        emptyIcon={<StarIcon style={{ opacity: 0.3 }} fontSize="inherit" />}
        sx={{
          fontSize: '3rem',
          '& .MuiRating-iconFilled': {
            color: 'primary.main',
          },
        }}
      />
      {value !== null && (
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mt: 2, fontWeight: 500 }}
        >
          {labels[hover !== -1 ? hover : value] || 'Select a rating'}
        </Typography>
      )}
    </Box>
  );
};
