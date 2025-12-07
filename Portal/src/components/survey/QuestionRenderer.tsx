import React from 'react';
import { Box, Paper, Typography, Chip } from '@mui/material';
import { Question } from '@/types/survey';
import { SingleChoiceQuestion } from './SingleChoiceQuestion';
import { MultipleChoiceQuestion } from './MultipleChoiceQuestion';
import { RatingQuestion } from './RatingQuestion';
import { NPSQuestion } from './NPSQuestion';
import { MatrixQuestion } from './MatrixQuestion';
import { RankingQuestion } from './RankingQuestion';
import { SliderQuestion } from './SliderQuestion';
import { DateQuestion } from './DateQuestion';
import { TextQuestion } from './TextQuestion';
import { FileUploadQuestion } from './FileUploadQuestion';

interface QuestionRendererProps {
  question: Question;
  questionNumber: number;
  value: unknown;
  onChange: (value: unknown) => void;
}

export const QuestionRenderer: React.FC<QuestionRendererProps> = ({
  question,
  questionNumber,
  value,
  onChange,
}) => {
  const renderQuestion = () => {
    switch (question.type) {
      case 'single_choice':
        return (
          <SingleChoiceQuestion
            question={question}
            value={value as string}
            onChange={onChange}
          />
        );
      case 'multiple_choice':
        return (
          <MultipleChoiceQuestion
            question={question}
            value={value as string[]}
            onChange={onChange}
          />
        );
      case 'rating':
        return (
          <RatingQuestion
            question={question}
            value={value as number}
            onChange={onChange}
          />
        );
      case 'nps':
        return (
          <NPSQuestion
            question={question}
            value={value as number | null}
            onChange={onChange}
          />
        );
      case 'matrix':
        return (
          <MatrixQuestion
            question={question}
            value={value as Record<string, string>}
            onChange={onChange}
          />
        );
      case 'ranking':
        return (
          <RankingQuestion
            question={question}
            value={value as string[]}
            onChange={onChange}
          />
        );
      case 'slider':
        return (
          <SliderQuestion
            question={question}
            value={value as number}
            onChange={onChange}
          />
        );
      case 'date':
        return (
          <DateQuestion
            question={question}
            value={value as string}
            onChange={onChange}
          />
        );
      case 'text':
      case 'textarea':
        return (
          <TextQuestion
            question={question}
            value={value as string}
            onChange={onChange}
          />
        );
      case 'file_upload':
        return (
          <FileUploadQuestion
            question={question}
            value={value as { name: string; size: number; type: string }[]}
            onChange={onChange}
          />
        );
      default:
        return <Typography color="error">Unknown question type</Typography>;
    }
  };

  return (
    <Paper
      elevation={0}
      className="animate-slide-in"
      sx={{
        p: { xs: 2, sm: 4 },
        mb: 3,
        borderRadius: 3,
        border: '1px solid',
        borderColor: 'divider',
        bgcolor: 'background.paper',
      }}
    >
      <Box sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <Typography
            variant="subtitle2"
            sx={{
              px: 1.5,
              py: 0.5,
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              borderRadius: 1,
              fontWeight: 600,
            }}
          >
            Q{questionNumber}
          </Typography>
          {question.required && (
            <Chip
              label="Required"
              size="small"
              color="error"
              variant="outlined"
              sx={{ height: 24 }}
            />
          )}
        </Box>
        <Typography variant="h6" fontWeight={600} sx={{ mt: 1 }}>
          {question.title}
        </Typography>
        {question.description && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {question.description}
          </Typography>
        )}
      </Box>
      {renderQuestion()}
    </Paper>
  );
};
