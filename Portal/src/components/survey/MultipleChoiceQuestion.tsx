import React from 'react';
import {
  FormControl,
  FormControlLabel,
  Checkbox,
  Typography,
  Paper,
  FormGroup,
} from '@mui/material';
import { Question } from '@/types/survey';

interface MultipleChoiceQuestionProps {
  question: Question;
  value: string[];
  onChange: (value: string[]) => void;
}

export const MultipleChoiceQuestion: React.FC<MultipleChoiceQuestionProps> = ({
  question,
  value = [],
  onChange,
}) => {
  const handleToggle = (optionValue: string) => {
    const newValue = value.includes(optionValue)
      ? value.filter((v) => v !== optionValue)
      : [...value, optionValue];
    onChange(newValue);
  };

  return (
    <FormControl component="fieldset" fullWidth>
      <FormGroup>
        {question.options?.map((option) => (
          <Paper
            key={option.id}
            elevation={0}
            sx={{
              mb: 1,
              p: 1.5,
              border: '1px solid',
              borderColor: value.includes(option.value) ? 'primary.main' : 'divider',
              borderRadius: 2,
              cursor: 'pointer',
              transition: 'all 0.2s',
              bgcolor: value.includes(option.value) ? 'primary.50' : 'background.paper',
              '&:hover': {
                borderColor: 'primary.main',
                bgcolor: 'action.hover',
              },
            }}
            onClick={() => handleToggle(option.value)}
          >
            <FormControlLabel
              control={
                <Checkbox
                  checked={value.includes(option.value)}
                  color="primary"
                />
              }
              label={
                <Typography variant="body1">{option.label}</Typography>
              }
              sx={{ m: 0, width: '100%' }}
            />
          </Paper>
        ))}
      </FormGroup>
    </FormControl>
  );
};
