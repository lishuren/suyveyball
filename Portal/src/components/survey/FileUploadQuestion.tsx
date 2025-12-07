import React, { useRef } from 'react';
import {
  Box,
  Button,
  Typography,
  Paper,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemSecondaryAction,
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import DeleteIcon from '@mui/icons-material/Delete';
import { Question } from '@/types/survey';

interface FileInfo {
  name: string;
  size: number;
  type: string;
}

interface FileUploadQuestionProps {
  question: Question;
  value: FileInfo[];
  onChange: (value: FileInfo[]) => void;
}

export const FileUploadQuestion: React.FC<FileUploadQuestionProps> = ({
  question,
  value = [],
  onChange,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const maxFiles = question.maxFiles || 5;
  const acceptedTypes = question.acceptedFileTypes?.join(',') || '*';

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    const newFiles: FileInfo[] = [];
    for (let i = 0; i < files.length && value.length + newFiles.length < maxFiles; i++) {
      newFiles.push({
        name: files[i].name,
        size: files[i].size,
        type: files[i].type,
      });
    }

    onChange([...value, ...newFiles]);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemove = (index: number) => {
    const newValue = [...value];
    newValue.splice(index, 1);
    onChange(newValue);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <Box>
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept={acceptedTypes}
        onChange={handleFileSelect}
        style={{ display: 'none' }}
      />
      
      <Paper
        elevation={0}
        sx={{
          p: 4,
          border: '2px dashed',
          borderColor: 'divider',
          borderRadius: 2,
          textAlign: 'center',
          cursor: 'pointer',
          transition: 'all 0.2s',
          '&:hover': {
            borderColor: 'primary.main',
            bgcolor: 'action.hover',
          },
        }}
        onClick={() => fileInputRef.current?.click()}
      >
        <CloudUploadIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 1 }} />
        <Typography variant="body1" color="text.secondary">
          Click to upload or drag and drop
        </Typography>
        <Typography variant="caption" color="text.disabled">
          {question.acceptedFileTypes?.join(', ') || 'All file types'} (Max {maxFiles} files)
        </Typography>
      </Paper>

      {value.length > 0 && (
        <List sx={{ mt: 2 }}>
          {value.map((file, index) => (
            <ListItem
              key={index}
              sx={{
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 2,
                mb: 1,
              }}
            >
              <ListItemIcon>
                <InsertDriveFileIcon color="primary" />
              </ListItemIcon>
              <ListItemText
                primary={file.name}
                secondary={formatFileSize(file.size)}
              />
              <ListItemSecondaryAction>
                <IconButton edge="end" onClick={() => handleRemove(index)}>
                  <DeleteIcon />
                </IconButton>
              </ListItemSecondaryAction>
            </ListItem>
          ))}
        </List>
      )}
    </Box>
  );
};
