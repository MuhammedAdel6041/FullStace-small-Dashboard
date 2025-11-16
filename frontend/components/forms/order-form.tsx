'use client';
import { useForm, useFieldArray } from 'react-hook-form';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Product, OrderItem } from '@/lib/types';

interface OrderFormData {
  items: { product_id: number; quantity: number }[];
}

export default function OrderForm() {
  const { register, handleSubmit, control, reset } = useForm<OrderFormData>({
    defaultValues: { items: [{ product_id: 0, quantity: 1 }] },
  });
  const { fields, append, remove } = useFieldArray({ control, name: 'items' });
  const queryClient = useQueryClient();

  const { data: products } = useQuery({
    queryKey: ['products'],
    queryFn: () => api.get('/products').then(res => res.data),
  });

  const onSubmit = async (data: OrderFormData) => {
    try {
      const orderData = {
        customer_id: 1, // افترض customer_id من Auth (غيرها لو لازم)
        items: data.items.map(item => ({
          product_id: item.product_id,
          quantity: item.quantity,
          unit_price: products.find((p: Product) => p.id === item.product_id)?.unit_price || 0,
        })),
      };
      await api.post('/orders', orderData);
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      reset();
    } catch (error) {
      alert('Failed to create order');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mb-4">
      {fields.map((field, index) => (
        <div key={field.id} className="flex space-x-2">
          <select {...register(`items.${index}.product_id`, { valueAsNumber: true })} className="border p-2">
            <option value={0}>Select Product</option>
            {products?.map((product: Product) => (
              <option key={product.id} value={product.id}>{product.product_name}</option>
            ))}
          </select>
          <Input {...register(`items.${index}.quantity`, { valueAsNumber: true })} type="number" placeholder="Quantity" />
          <Button type="button" onClick={() => remove(index)}>Remove</Button>
        </div>
      ))}
      <Button type="button" onClick={() => append({ product_id: 0, quantity: 1 })}>Add Item</Button>
      <Button type="submit">Create Order</Button>
    </form>
  );
}