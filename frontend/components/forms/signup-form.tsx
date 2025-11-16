'use client';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store';
import api from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface SignupFormData {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  password: string;
}

export default function SignupForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<SignupFormData>();
  const { login } = useAuthStore();
  const router = useRouter();

  const onSubmit = async (data: SignupFormData) => {
    try {
      const res = await api.post('/auth/signup', data);
      login(res.data.token, res.data.customer);
      router.push('/dashboard');
    } catch (error) {
      alert('Signup failed');
    }
  };

  return (
    <Card className="max-w-md mx-auto mt-10">
      <CardHeader>
        <CardTitle>Signup</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input {...register('first_name', { required: true })} placeholder="First Name" />
          <Input {...register('last_name', { required: true })} placeholder="Last Name" />
          <Input {...register('email', { required: true })} placeholder="Email" />
          <Input {...register('phone', { required: true })} placeholder="Phone" />
          <Input {...register('password', { required: true })} type="password" placeholder="Password" />
          <Button type="submit" className="w-full">Signup</Button>
        </form>
      </CardContent>
    </Card>
  );
}