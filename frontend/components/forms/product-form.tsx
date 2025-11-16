'use client';
import { useForm } from 'react-hook-form';
import { useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Product } from '@/lib/types';

interface ProductFormData {
  product_name: string;
  category: string;
  unit_price: number;
}

export default function ProductForm() {
  const { register, handleSubmit, reset } = useForm<ProductFormData>();
  const queryClient = useQueryClient();

  const onSubmit = async (data: ProductFormData) => {
    try {
      await api.post('/products', data);
      queryClient.invalidateQueries({ queryKey: ['products'] });
      reset();
    } catch (error) {
      alert('Failed to add product');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mb-4">
      <Input {...register('product_name', { required: true })} placeholder="Product Name" />
      <Input {...register('category', { required: true })} placeholder="Category" />
      <Input {...register('unit_price', { required: true, valueAsNumber: true })} type="number" placeholder="Unit Price" />
      <Button type="submit">Add Product</Button>
    </form>
  );
}