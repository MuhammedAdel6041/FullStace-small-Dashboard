'use client';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import ProtectedRoute from '@/components/auth/protected-route';
import OrderForm from '@/components/forms/order-form';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Order } from '@/lib/types';

export default function OrdersPage() {
    const { data: orders } = useQuery({
        queryKey: ['orders'],
        queryFn: () => api.get('/orders').then(res => res.data), // افترض API لجلب الطلبات
    });

    return (
        <ProtectedRoute>
            <div className="container mx-auto p-4">
                <h1 className="text-3xl font-bold mb-4">Orders</h1>
                <OrderForm />
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>ID</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Total</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {orders?.map((order: Order) => (
                            <TableRow key={order.id}>
                                <TableCell>{order.id}</TableCell>
                                <TableCell>{order.order_date}</TableCell>
                                <TableCell>{order.total_amount}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </ProtectedRoute>
    );
}