import React from 'react';
import { Alert } from 'react-bootstrap';

export default function AlertMsg({ show, variant='success', message, onClose }){
  if(!show) return null;
  return (
    <Alert variant={variant} onClose={onClose} dismissible>
      {message}
    </Alert>
  );
}
