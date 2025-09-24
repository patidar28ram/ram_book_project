import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import DatePicker from 'react-datepicker';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Form, Button } from 'react-bootstrap';
import dayjs from 'dayjs';

const schema = yup.object({
  title: yup.string().required('Title required').min(3, 'At least 3 characters'),
  author: yup.string().required('Author required'),
  publishedDate: yup.date().required('Published date required').max(new Date(), 'Published date must be in the past'),
  description: yup.string().nullable()
});

export default function BookForm({ initialValues={}, onSubmit, submitLabel='Save' }){
  const { register, handleSubmit, control, formState: { errors, isSubmitting } } = useForm({
    defaultValues: {
      title: initialValues.title || '',
      author: initialValues.author || '',
      description: initialValues.description || '',
      publishedDate: initialValues.publishedDate ? new Date(initialValues.publishedDate) : null
    },
    resolver: yupResolver(schema)
  });

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <Form.Group className="mb-3">
        <Form.Label>Title</Form.Label>
        <Form.Control {...register('title')} placeholder="Book title" />
        <Form.Text className="text-danger">{errors.title?.message}</Form.Text>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Author</Form.Label>
        <Form.Control {...register('author')} placeholder="Author name" />
        <Form.Text className="text-danger">{errors.author?.message}</Form.Text>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Published Date</Form.Label>
        <Controller
          control={control}
          name="publishedDate"
          render={({ field }) => (
            <DatePicker
              selected={field.value}
              onChange={field.onChange}
              dateFormat="yyyy-MM-dd"
              className="form-control"
              maxDate={new Date()}
              placeholderText="Select past date"
            />
          )}
        />
        <Form.Text className="text-danger">{errors.publishedDate?.message}</Form.Text>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Description</Form.Label>
        <Form.Control as="textarea" rows={4} {...register('description')} placeholder="Book description (optional)" />
      </Form.Group>

      <Button type="submit" disabled={isSubmitting}>{submitLabel}</Button>
    </Form>
  );
}
