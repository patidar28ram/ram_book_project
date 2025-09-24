import React from 'react';
import { Modal, Button } from 'react-bootstrap';

export default function BookViewModal({ show, book, onClose }) {
  if (!book) return null;

  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Book Details</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p><strong>ID:</strong> {book.id}</p>
        <p><strong>Title:</strong> {book.title}</p>
        <p><strong>Author:</strong> {book.author}</p>
        <p><strong>Published Date:</strong> {book.publishedDate || '—'}</p>
        <p><strong>Description:</strong> {book.description || '—'}</p>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>Close</Button>
      </Modal.Footer>
    </Modal>
  );
}
