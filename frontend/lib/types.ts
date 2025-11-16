export interface Customer {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    password?: string;   
}

export interface Product {
    id: number;
    product_name: string;
    category: string;
    unit_price: number;
}

export interface Order {
    id: number;
    customer_id: number;
    order_date: string;
    total_amount: number;
    items?: OrderItem[];
}

export interface OrderItem {
    id: number;
    order_id: number;
    product_id: number;
    quantity: number;
    unit_price: number;
}

export interface AuthResponse {
    token: string;
    customer: Customer;
}