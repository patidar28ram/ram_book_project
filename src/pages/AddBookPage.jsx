import React, { useState } from 'react';
import BookForm from '../forms/BookForm';
import BookService from '../api/BookService';
import { useNavigate } from 'react-router-dom';
import AlertMsg from '../components/AlertMsg';

export default function AddBookPage(){
  const nav = useNavigate();
  const [alert, setAlert] = useState({show:false,variant:'success',message:''});

  async function onSubmit(data){
    // ensure publishedDate is ISO string
    const book = {
      title: data.title,
      author: data.author,
      description: data.description,
      publishedDate: data.publishedDate ? data.publishedDate.toISOString().slice(0,10) : null
    };
    try{
      await BookService.createBook(book);
      setAlert({show:true, variant:'success', message:'Book added'});
      setTimeout(()=>nav('/books'), 700);
    }catch(err){
      setAlert({show:true, variant:'danger', message:'Failed to add book'});
    }
  }

  return (
    <div>
      <h3>Add Book</h3>
      <AlertMsg show={alert.show} variant={alert.variant} message={alert.message} onClose={()=>setAlert(s=>({ ...s, show:false }))} />
      <BookForm onSubmit={onSubmit} submitLabel="Add Book" />
    </div>
  );
}
