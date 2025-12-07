import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { User, AuthState } from '@/types/survey';

interface AuthContextType extends AuthState {
  loginWithPassword: (username: string, password: string) => Promise<void>;
  loginWithWeChat: (code: string) => Promise<void>;
  logout: () => void;
  getWeChatQRCode: () => Promise<string>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const loginWithPassword = useCallback(async (username: string, password: string) => {
    setIsLoading(true);
    try {
      // Mock API call - replace with actual backend call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (username && password) {
        setUser({
          id: '1',
          username,
          email: `${username}@example.com`,
        });
      } else {
        throw new Error('Invalid credentials');
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loginWithWeChat = useCallback(async (code: string) => {
    setIsLoading(true);
    try {
      // Mock API call - replace with actual WeChat OAuth callback
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setUser({
        id: '2',
        username: 'WeChat User',
        avatar: 'https://via.placeholder.com/40',
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getWeChatQRCode = useCallback(async (): Promise<string> => {
    // Mock API call - replace with actual WeChat QR code generation
    await new Promise(resolve => setTimeout(resolve, 500));
    return 'mock-wechat-qr-url';
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        loginWithPassword,
        loginWithWeChat,
        logout,
        getWeChatQRCode,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
