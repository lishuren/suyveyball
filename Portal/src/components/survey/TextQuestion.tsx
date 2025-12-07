import React from 'react';
import { TextField } from '@mui/material';
import { Question } from '@/types/survey';

interface TextQuestionProps {
  question: Question;
  value: string;
  onChange: (value: string) => void;
}

export const TextQuestion: React.FC<TextQuestionProps> = ({
  question,
  value,
  onChange,
}) => {
  const isTextarea = question.type === 'textarea';

  return (
    <TextField
      fullWidth
      multiline={isTextarea}
      rows={isTextarea ? 4 : 1}
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      placeholder={question.placeholder || (isTextarea ? 'Enter your response...' : 'Type here...')}
      sx={{
        '& .MuiOutlinedInput-root': {
          borderRadius: 2,
        },
      }}
    />
  );
};
