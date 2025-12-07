import React from 'react';
import { Box, Button, Typography, useTheme } from '@mui/material';
import { Question } from '@/types/survey';

interface NPSQuestionProps {
  question: Question;
  value: number | null;
  onChange: (value: number) => void;
}

export const NPSQuestion: React.FC<NPSQuestionProps> = ({
  question,
  value,
  onChange,
}) => {
  const theme = useTheme();
  const minValue = question.minValue ?? 0;
  const maxValue = question.maxValue ?? 10;
  const scores = Array.from({ length: maxValue - minValue + 1 }, (_, i) => minValue + i);

  const getColor = (score: number) => {
    if (score <= 6) return theme.palette.error.main;
    if (score <= 8) return theme.palette.warning.main;
    return theme.palette.success.main;
  };

  const getBgColor = (score: number) => {
    if (score <= 6) return theme.palette.error.light;
    if (score <= 8) return theme.palette.warning.light;
    return theme.palette.success.light;
  };

  return (
    <Box sx={{ py: 2 }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          gap: { xs: 0.5, sm: 1 },
          flexWrap: 'wrap',
          mb: 2,
        }}
      >
        {scores.map((score) => (
          <Button
            key={score}
            variant={value === score ? 'contained' : 'outlined'}
            onClick={() => onChange(score)}
            sx={{
              minWidth: { xs: 36, sm: 44 },
              height: { xs: 36, sm: 44 },
              borderRadius: '50%',
              p: 0,
              fontSize: '1rem',
              fontWeight: 600,
              borderColor: value === score ? 'transparent' : 'divider',
              bgcolor: value === score ? getColor(score) : 'transparent',
              color: value === score ? 'white' : 'text.primary',
              '&:hover': {
                bgcolor: value === score ? getColor(score) : getBgColor(score),
                borderColor: getColor(score),
              },
            }}
          >
            {score}
          </Button>
        ))}
      </Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          px: { xs: 0, sm: 2 },
        }}
      >
        <Typography variant="caption" color="text.secondary">
          {question.minLabel || 'Not at all likely'}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {question.maxLabel || 'Extremely likely'}
        </Typography>
      </Box>
    </Box>
  );
};
