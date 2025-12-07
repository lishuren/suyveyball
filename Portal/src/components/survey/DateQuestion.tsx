import React from 'react';
import { TextField } from '@mui/material';
import { Question } from '@/types/survey';

interface DateQuestionProps {
  question: Question;
  value: string;
  onChange: (value: string) => void;
}

export const DateQuestion: React.FC<DateQuestionProps> = ({
  question,
  value,
  onChange,
}) => {
  return (
    <TextField
      type="date"
      fullWidth
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      InputLabelProps={{ shrink: true }}
      sx={{
        maxWidth: 300,
        '& .MuiOutlinedInput-root': {
          borderRadius: 2,
        },
      }}
    />
  );
};
