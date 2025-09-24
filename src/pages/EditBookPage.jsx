import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import BookService from '../api/BookService';
import BookForm from '../forms/BookForm';
import AlertMsg from '../components/AlertMsg';

export default function EditBookPage(){
  const { id } = useParams();
  const nav = useNavigate();
  const [book, setBook] = useState(null);
  const [alert, setAlert] = useState({show:false, variant:'success', message:''});

  useEffect(() => {
    async function load(){
      const b = await BookService.getBookById(id);
      setBook(b);
    }
    load();
  }, [id]);

  async function onSubmit(data){
    const payload = {
      title: data.title,
      author: data.author,
      description: data.description,
      publishedDate: data.publishedDate ? data.publishedDate.toISOString().slice(0,10) : null
    };
    try{
      await BookService.updateBook(id, payload);
      setAlert({show:true, variant:'success', message:'Book updated'});
      setTimeout(()=>nav('/books'), 700);
    }catch(err){
      setAlert({show:true, variant:'danger', message:'Update failed'});
    }
  }

  if(!book) return <div>Loading...</div>;

  return (
    <div>
      <h3>Edit Book #{book.id}</h3>
      <AlertMsg show={alert.show} variant={alert.variant} message={alert.message} onClose={()=>setAlert(s=>({ ...s, show:false }))} />
      <BookForm initialValues={book} onSubmit={onSubmit} submitLabel="Update Book" />
    </div>
  );
}
