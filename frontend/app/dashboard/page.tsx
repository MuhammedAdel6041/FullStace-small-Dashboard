'use client';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import ProtectedRoute from '@/components/auth/protected-route';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Dashboard() {
  const { data: revenue } = useQuery({
    queryKey: ['revenue'],
    queryFn: () => api.get('/products/revenue').then(res => res.data),
  });

  const { data: avgValue } = useQuery({
    queryKey: ['avg-value'],
    queryFn: () => api.get('/orders/avg-value').then(res => res.data),
  });

  return (
    <ProtectedRoute>
      <div className="container mx-auto p-4">
        <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Total Revenue</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl">{revenue?.total || 0}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Average Order Value</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl">{avgValue?.avg || 0}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </ProtectedRoute>
  );
}