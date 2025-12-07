import React from 'react';
import {
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
  Typography,
  Paper,
} from '@mui/material';
import { Question } from '@/types/survey';

interface SingleChoiceQuestionProps {
  question: Question;
  value: string;
  onChange: (value: string) => void;
}

export const SingleChoiceQuestion: React.FC<SingleChoiceQuestionProps> = ({
  question,
  value,
  onChange,
}) => {
  return (
    <FormControl component="fieldset" fullWidth>
      <RadioGroup
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
      >
        {question.options?.map((option) => (
          <Paper
            key={option.id}
            elevation={0}
            sx={{
              mb: 1,
              p: 1.5,
              border: '1px solid',
              borderColor: value === option.value ? 'primary.main' : 'divider',
              borderRadius: 2,
              cursor: 'pointer',
              transition: 'all 0.2s',
              bgcolor: value === option.value ? 'primary.50' : 'background.paper',
              '&:hover': {
                borderColor: 'primary.main',
                bgcolor: 'action.hover',
              },
            }}
            onClick={() => onChange(option.value)}
          >
            <FormControlLabel
              value={option.value}
              control={<Radio color="primary" />}
              label={
                <Typography variant="body1">{option.label}</Typography>
              }
              sx={{ m: 0, width: '100%' }}
            />
          </Paper>
        ))}
      </RadioGroup>
    </FormControl>
  );
};
