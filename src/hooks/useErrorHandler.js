import { useCallback } from 'react';
import { toast } from 'react-toastify';

export const useErrorHandler = () => {
  const handleError = useCallback((error) => {
    console.error('API Error:', error);
    
    const message = error.message || 'An unexpected error occurred';
    toast.error(message);
    
    // Log to error tracking service in production
    if (process.env.NODE_ENV === 'production') {
      // errorTracker.captureException(error);
    }
  }, []);

  const handleSuccess = useCallback((message) => {
    toast.success(message);
  }, []);

  return { handleError, handleSuccess };
};
