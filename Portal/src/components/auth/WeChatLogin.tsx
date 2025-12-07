import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  CircularProgress,
  Paper,
} from '@mui/material';
import QrCodeIcon from '@mui/icons-material/QrCode2';
import RefreshIcon from '@mui/icons-material/Refresh';
import { useAuth } from '@/contexts/AuthContext';

export const WeChatLogin: React.FC = () => {
  const { getWeChatQRCode, loginWithWeChat, isLoading } = useAuth();
  const [qrLoading, setQrLoading] = useState(true);
  const [qrExpired, setQrExpired] = useState(false);

  const loadQRCode = async () => {
    setQrLoading(true);
    setQrExpired(false);
    try {
      await getWeChatQRCode();
      // Simulate QR code expiration after 2 minutes
      setTimeout(() => setQrExpired(true), 120000);
    } finally {
      setQrLoading(false);
    }
  };

  useEffect(() => {
    loadQRCode();
    
    // Poll for scan status (mock implementation)
    const pollInterval = setInterval(() => {
      // In real implementation, check if QR was scanned
      // If scanned, call loginWithWeChat(code)
    }, 2000);

    return () => clearInterval(pollInterval);
  }, []);

  return (
    <Box sx={{ textAlign: 'center' }}>
      <Paper
        elevation={0}
        className="wechat-qr-container"
        sx={{
          width: 240,
          height: 240,
          mx: 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 3,
          mb: 3,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {qrLoading ? (
          <CircularProgress sx={{ color: '#07C160' }} />
        ) : qrExpired ? (
          <Box
            onClick={loadQRCode}
            sx={{
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 1,
            }}
          >
            <RefreshIcon sx={{ fontSize: 40, color: '#07C160' }} />
            <Typography variant="body2" color="text.secondary">
              QR expired. Click to refresh
            </Typography>
          </Box>
        ) : (
          <Box sx={{ p: 3 }}>
            <QrCodeIcon sx={{ fontSize: 180, color: '#07C160' }} />
          </Box>
        )}
      </Paper>

      <Typography variant="body1" fontWeight={500} gutterBottom>
        Scan with WeChat to login
      </Typography>
      <Typography variant="body2" color="text.secondary">
        Open WeChat and scan the QR code above
      </Typography>
    </Box>
  );
};
