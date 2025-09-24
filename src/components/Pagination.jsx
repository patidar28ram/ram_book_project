import React from 'react';
import { Pagination } from 'react-bootstrap';

export default function PaginationComp({ total, pageSize, currentPage, onPageChange }){
  const totalPages = Math.ceil(total / pageSize);
  if(totalPages <= 1) return null;
  const pages = [];
  const start = Math.max(1, currentPage - 2);
  const end = Math.min(totalPages, start + 4);

  for(let p = start; p <= end; p++) pages.push(p);

  return (
    <Pagination>
      <Pagination.Prev disabled={currentPage===1} onClick={() => onPageChange(currentPage-1)} />
      {start > 1 && <Pagination.Item onClick={() => onPageChange(1)}>1</Pagination.Item>}
      {start > 2 && <Pagination.Ellipsis />}
      {pages.map(p => (
        <Pagination.Item key={p} active={p===currentPage} onClick={() => onPageChange(p)}>{p}</Pagination.Item>
      ))}
      {end < totalPages -1 && <Pagination.Ellipsis />}
      {end < totalPages && <Pagination.Item onClick={() => onPageChange(totalPages)}>{totalPages}</Pagination.Item>}
      <Pagination.Next disabled={currentPage===totalPages} onClick={() => onPageChange(currentPage+1)} />
    </Pagination>
  );
}
