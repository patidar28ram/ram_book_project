import React, { useEffect, useState } from 'react';
import BookService from '../api/BookService';
import { Table, Button, Row, Col, Form } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import PaginationComp from '../components/Pagination';
import ConfirmModal from '../components/ConfirmModal';
import AlertMsg from '../components/AlertMsg';
import HighlightText from '../components/HighlightText';
import BookViewModal from '../components/BookViewModal';

export default function BooksPage() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const [loading, setLoading] = useState(true);

  const [toDelete, setToDelete] = useState(null);
  const [viewBook, setViewBook] = useState(null);
  const [alert, setAlert] = useState({ show: false, variant: 'success', message: '' });

  async function load() {
    setLoading(true);
    const data = await BookService.getBooks();
    setBooks(data);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  const filtered = books.filter(b => b.title.toLowerCase().includes(search.toLowerCase()));
  const total = filtered.length;
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

  async function confirmDelete() {
    try {
      await BookService.deleteBook(toDelete.id);
      setAlert({ show: true, variant: 'success', message: 'Book deleted' });
      setToDelete(null);
      await load();
    } catch (err) {
      setAlert({ show: true, variant: 'danger', message: 'Delete failed' });
    }
  }

  return (
    <>
      <Row className="mb-3 align-items-center">
        <Col md={6}><h3>Books</h3></Col>
        <Col md={6}>
          <Form>
            <Form.Control
              placeholder="Search by title"
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
            />
          </Form>
        </Col>
      </Row>

      <AlertMsg show={alert.show} variant={alert.variant} message={alert.message} onClose={() => setAlert(s => ({ ...s, show: false }))} />

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Author</th>
            <th>Published</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr><td colSpan="5">Loading...</td></tr>
          ) : (
            paged.length === 0 ? (
              <tr><td colSpan="5">No books</td></tr>
            ) : (
              paged.map(b => (
                <tr key={b.id}>
                  <td>{b.id}</td>
                  <td><HighlightText text={b.title} highlight={search} /></td>
                  <td>{b.author}</td>
                  <td>{b.publishedDate || '—'}</td>
                  <td>
                    <Button variant="info" size="sm" className="me-2" onClick={() => setViewBook(b)}>View</Button>
                    <Button variant="primary" size="sm" as={Link} to={`/books/edit/${b.id}`} className="me-2">Edit</Button>
                    <Button variant="danger" size="sm" onClick={() => setToDelete(b)}>Delete</Button>
                  </td>
                </tr>
              ))
            )
          )}
        </tbody>
      </Table>

      <div className="d-flex justify-content-between align-items-center">
        <div>Showing {Math.min((page - 1) * pageSize + 1, total)} - {Math.min(page * pageSize, total)} of {total}</div>
        <PaginationComp total={total} pageSize={pageSize} currentPage={page} onPageChange={p => setPage(p)} />
      </div>

      {/* Delete confirmation modal */}
      <ConfirmModal
        show={!!toDelete}
        title="Delete book?"
        body={toDelete ? `Are you sure you want to delete "${toDelete.title}"?` : ''}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />

      {/* View book modal */}
      <BookViewModal
        show={!!viewBook}
        book={viewBook}
        onClose={() => setViewBook(null)}
      />
    </>
  );
}
