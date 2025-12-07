import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  IconButton,
} from '@mui/material';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { Question, QuestionOption } from '@/types/survey';

interface RankingQuestionProps {
  question: Question;
  value: string[];
  onChange: (value: string[]) => void;
}

export const RankingQuestion: React.FC<RankingQuestionProps> = ({
  question,
  value = [],
  onChange,
}) => {
  const [items, setItems] = useState<QuestionOption[]>([]);

  useEffect(() => {
    if (question.options) {
      if (value.length > 0) {
        // Restore order from value
        const orderedItems = value
          .map((v) => question.options!.find((o) => o.value === v))
          .filter(Boolean) as QuestionOption[];
        setItems(orderedItems);
      } else {
        setItems([...question.options]);
        onChange(question.options.map((o) => o.value));
      }
    }
  }, [question.options]);

  const moveItem = (index: number, direction: 'up' | 'down') => {
    const newItems = [...items];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    
    if (targetIndex < 0 || targetIndex >= newItems.length) return;
    
    [newItems[index], newItems[targetIndex]] = [newItems[targetIndex], newItems[index]];
    setItems(newItems);
    onChange(newItems.map((item) => item.value));
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
      {items.map((item, index) => (
        <Paper
          key={item.id}
          elevation={0}
          sx={{
            display: 'flex',
            alignItems: 'center',
            p: 2,
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 2,
            bgcolor: 'background.paper',
            transition: 'all 0.2s',
            '&:hover': {
              borderColor: 'primary.main',
              bgcolor: 'action.hover',
            },
          }}
        >
          <DragIndicatorIcon sx={{ color: 'text.disabled', mr: 2 }} />
          <Box
            sx={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 600,
              fontSize: '0.875rem',
              mr: 2,
            }}
          >
            {index + 1}
          </Box>
          <Typography variant="body1" sx={{ flex: 1 }}>
            {item.label}
          </Typography>
          <Box sx={{ display: 'flex', gap: 0.5 }}>
            <IconButton
              size="small"
              onClick={() => moveItem(index, 'up')}
              disabled={index === 0}
              sx={{ opacity: index === 0 ? 0.3 : 1 }}
            >
              <KeyboardArrowUpIcon />
            </IconButton>
            <IconButton
              size="small"
              onClick={() => moveItem(index, 'down')}
              disabled={index === items.length - 1}
              sx={{ opacity: index === items.length - 1 ? 0.3 : 1 }}
            >
              <KeyboardArrowDownIcon />
            </IconButton>
          </Box>
        </Paper>
      ))}
    </Box>
  );
};
