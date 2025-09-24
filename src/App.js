import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AppNavbar from './components/AppNavbar';
import BooksPage from './pages/BooksPage';
import AddBookPage from './pages/AddBookPage';
import EditBookPage from './pages/EditBookPage';
import './App.css';

export default function App(){
  return (
    <div>
      <AppNavbar />
      <div className="container my-4">
        <Routes>
          <Route path="/" element={<Navigate to="/books" replace />} />
          <Route path="/books" element={<BooksPage />} />
          <Route path="/books/add" element={<AddBookPage />} />
          <Route path="/books/edit/:id" element={<EditBookPage />} />
        </Routes>
      </div>
    </div>
  );
}
