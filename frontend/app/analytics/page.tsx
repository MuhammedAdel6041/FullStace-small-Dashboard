/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import ProtectedRoute from '@/components/auth/protected-route';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';



export default function AnalyticsPage() {
  const { data: revenue } = useQuery({
    queryKey: ['revenue'],
    queryFn: () => api.get('/products/revenue').then(res => res.data),
  });

  const { data: itemsSold } = useQuery({
    queryKey: ['items-sold'],
    queryFn: () => api.get('/products/items-sold').then(res => res.data),
  });

  const { data: topCustomers } = useQuery({
    queryKey: ['top-10'],
    queryFn: () => api.get('/orders/top-10').then(res => res.data),
  });

  // Chart config لـ Shadcn (للألوان والتسميات)
  const revenueChartConfig = {
    total_revenue: {
      label: 'Total Revenue',
      color: 'hsl(var(--chart-1))',  // استخدم CSS variables من Shadcn
    },
  };

  const itemsSoldChartConfig = {
    total_sold: {
      label: 'Total Sold',
      color: 'hsl(var(--chart-2))',
    },
  };

  return (
    <ProtectedRoute>
      <div className="container mx-auto p-4">
        <h1 className="text-3xl font-bold mb-4">Analytics</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Revenue by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={revenueChartConfig} className="h-[300px] w-full">
                <BarChart data={revenue}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="total_revenue" fill="var(--color-total_revenue)" />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Items Sold</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={itemsSoldChartConfig} className="h-[300px] w-full">
                <BarChart data={itemsSold}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="product_name" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="total_sold" fill="var(--color-total_sold)" />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Top 10 Customers</CardTitle>
            </CardHeader>
            <CardContent>
              <ul>
                {topCustomers?.map((customer: any, index: number) => (
                  <li key={index}>{customer.customer_name}: ${customer.total_spent}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </ProtectedRoute>
  );
}