import React from 'react';
import { Box, Slider, Typography } from '@mui/material';
import { Question } from '@/types/survey';

interface SliderQuestionProps {
  question: Question;
  value: number;
  onChange: (value: number) => void;
}

export const SliderQuestion: React.FC<SliderQuestionProps> = ({
  question,
  value,
  onChange,
}) => {
  const minValue = question.minValue ?? 0;
  const maxValue = question.maxValue ?? 100;
  const step = question.step ?? 1;

  return (
    <Box sx={{ px: 2, py: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
        <Typography
          variant="h4"
          fontWeight={600}
          color="primary.main"
        >
          {value ?? Math.round((minValue + maxValue) / 2)}
        </Typography>
      </Box>
      <Slider
        value={value ?? Math.round((minValue + maxValue) / 2)}
        min={minValue}
        max={maxValue}
        step={step}
        onChange={(_, newValue) => onChange(newValue as number)}
        valueLabelDisplay="auto"
        sx={{
          '& .MuiSlider-thumb': {
            width: 24,
            height: 24,
          },
          '& .MuiSlider-track': {
            height: 8,
          },
          '& .MuiSlider-rail': {
            height: 8,
            opacity: 0.3,
          },
        }}
      />
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
        <Typography variant="caption" color="text.secondary">
          {question.minLabel || minValue}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {question.maxLabel || maxValue}
        </Typography>
      </Box>
    </Box>
  );
};
