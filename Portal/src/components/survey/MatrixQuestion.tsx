import React from 'react';
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Radio,
  Typography,
  Paper,
  useMediaQuery,
  useTheme,
  FormControl,
  RadioGroup,
  FormControlLabel,
} from '@mui/material';
import { Question } from '@/types/survey';

interface MatrixQuestionProps {
  question: Question;
  value: Record<string, string>;
  onChange: (value: Record<string, string>) => void;
}

export const MatrixQuestion: React.FC<MatrixQuestionProps> = ({
  question,
  value = {},
  onChange,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleChange = (rowId: string, columnValue: string) => {
    onChange({ ...value, [rowId]: columnValue });
  };

  if (isMobile) {
    // Mobile-friendly stacked layout
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {question.matrixRows?.map((row) => (
          <Paper key={row.id} elevation={0} sx={{ p: 2, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
            <Typography variant="subtitle1" fontWeight={500} sx={{ mb: 2 }}>
              {row.label}
            </Typography>
            <FormControl component="fieldset" fullWidth>
              <RadioGroup
                value={value[row.id] || ''}
                onChange={(e) => handleChange(row.id, e.target.value)}
              >
                {question.matrixColumns?.map((col) => (
                  <FormControlLabel
                    key={col.id}
                    value={col.value}
                    control={<Radio size="small" />}
                    label={col.label}
                    sx={{ mb: 0.5 }}
                  />
                ))}
              </RadioGroup>
            </FormControl>
          </Paper>
        ))}
      </Box>
    );
  }

  // Desktop table layout
  return (
    <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
      <Table>
        <TableHead>
          <TableRow sx={{ bgcolor: 'action.hover' }}>
            <TableCell sx={{ fontWeight: 600, width: '30%' }}></TableCell>
            {question.matrixColumns?.map((col) => (
              <TableCell key={col.id} align="center" sx={{ fontWeight: 600 }}>
                {col.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {question.matrixRows?.map((row) => (
            <TableRow key={row.id} hover>
              <TableCell sx={{ fontWeight: 500 }}>{row.label}</TableCell>
              {question.matrixColumns?.map((col) => (
                <TableCell key={col.id} align="center">
                  <Radio
                    checked={value[row.id] === col.value}
                    onChange={() => handleChange(row.id, col.value)}
                    size="small"
                  />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
