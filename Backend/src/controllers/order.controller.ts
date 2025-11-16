import { Request, Response } from "express";
import { db } from "../config/db";

// ============ 1. Create Order ============
export const createOrder = async (req: Request, res: Response) => {
  const connection = await db.getConnection();
  try {
    const { customer_id, items } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Order must have items" });
    }

    await connection.beginTransaction();

    // Calculate total
    let total = 0;
    items.forEach((item: any) => {
      total += item.unit_price * item.quantity;
    });

    // Insert order
    const [orderResult]: any = await connection.query(
      "INSERT INTO orders (customer_id, order_date, total_amount) VALUES (?, NOW(), ?)",
      [customer_id, total]
    );

    const order_id = orderResult.insertId;

    // Insert each order item
    for (const item of items) {
      await connection.query(
        "INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES (?, ?, ?, ?)",
        [order_id, item.product_id, item.quantity, item.unit_price]
      );
    }

    await connection.commit();
    connection.release();

    return res.json({ message: "Order created successfully", order_id });
  } catch (err) {
    await connection.rollback();
    connection.release();
    return res.status(500).json(err);
  }
};
export const averageOrderValue = async (req: Request, res: Response) => {
  try {
    const [rows]: any = await db.query(`
      SELECT AVG(total_amount) AS average_order_value FROM orders
    `);

    return res.json(rows[0]);
  } catch (err) {
    return res.status(500).json(err);
  }
};
export const customersWithNoOrders = async (req: Request, res: Response) => {
  try {
    const [rows]: any = await db.query(`
      SELECT * FROM customers
      LEFT JOIN orders ON customers.id = orders.customer_id
      WHERE orders.id IS NULL
    `);

    return res.json(rows);
  } catch (err) {
    return res.status(500).json(err);
  }
};
export const topCustomerByItems = async (req: Request, res: Response) => {
  try {
    const [rows]: any = await db.query(`
      SELECT customers.*, SUM(order_items.quantity) AS total_items
      FROM customers
      JOIN orders ON customers.id = orders.customer_id
      JOIN order_items ON orders.id = order_items.order_id
      GROUP BY customers.id
      ORDER BY total_items DESC
      LIMIT 1
    `);

    return res.json(rows[0]);
  } catch (err) {
    return res.status(500).json(err);
  }
};
export const top10Customers = async (req: Request, res: Response) => {
  try {
    const [rows]: any = await db.query(`
      SELECT customers.*, SUM(orders.total_amount) AS total_spent
      FROM customers
      JOIN orders ON customers.id = orders.customer_id
      GROUP BY customers.id
      ORDER BY total_spent DESC
      LIMIT 10
    `);

    return res.json(rows);
  } catch (err) {
    return res.status(500).json(err);
  }
};
export const customersWith5Orders = async (req: Request, res: Response) => {
  try {
    const [rows]: any = await db.query(`
      SELECT customers.*, COUNT(orders.id) AS total_orders
      FROM customers
      JOIN orders ON customers.id = orders.customer_id
      GROUP BY customers.id
      HAVING total_orders >= 5
    `);

    return res.json(rows);
  } catch (err) {
    return res.status(500).json(err);
  }
};
export const percentageMoreThan1Order = async (req: Request, res: Response) => {
  try {
    const [result]: any = await db.query(`
      SELECT 
        (
          (SELECT COUNT(*) 
           FROM ( SELECT customer_id, COUNT(*) AS c FROM orders GROUP BY customer_id HAVING c > 1 ) AS t)
          /
          (SELECT COUNT(*) FROM customers)
        ) * 100 AS percentage
    `);

    return res.json(result[0]);
  } catch (err) {
    return res.status(500).json(err);
  }
};
export const earliestOrder = async (req: Request, res: Response) => {
  try {
    const [rows]: any = await db.query(`
      SELECT customers.*, orders.order_date
      FROM orders
      JOIN customers ON customers.id = orders.customer_id
      ORDER BY order_date ASC
      LIMIT 1
    `);

    return res.json(rows[0]);
  } catch (err) {
    return res.status(500).json(err);
  }
};
