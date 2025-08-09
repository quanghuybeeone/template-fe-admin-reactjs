import { useContext } from 'react';
import { LoadingContext } from '../contexts/LoadingContext';

export const useLoading = () => {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error('useLoading must be used within LoadingProvider');
  }

  const { isLoading, startLoading, stopLoading } = context;

  const withLoading = async (asyncFunc) => {
    try {
      startLoading();
      return await asyncFunc();
    } finally {
      stopLoading();
    }
  };

  return { isLoading, startLoading, stopLoading, withLoading };
};
