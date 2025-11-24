import React from 'react';
import { useError } from '../../context/ErrorContext';
import ErrorNotification from './ErrorNotification';

const GlobalErrorHandler: React.FC = () => {
  const { error, clearError } = useError();

  if (error) {
    return <ErrorNotification message={error} onClose={clearError} />;
  }

  return null;
};

export default GlobalErrorHandler;