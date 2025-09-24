import React from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';

export default function AppNavbar(){
  const navigate = useNavigate();
  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand as={Link} to="/books">Book Dashboard</Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/books">Books</Nav.Link>
            <Nav.Link as={Link} to="/books/add">Add Book</Nav.Link>
          </Nav>
          <Button variant="outline-light" size="sm" onClick={() => navigate('/books')}>Refresh</Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
