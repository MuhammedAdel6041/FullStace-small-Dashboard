import { Request, Response } from "express";
import { db } from "../config/db";

// ============ Add Product ============
export const addProduct = async (req: Request, res: Response) => {
  try {
    const { product_name, category, unit_price } = req.body;

    await db.query(
      "INSERT INTO products (product_name, category, unit_price) VALUES (?, ?, ?)",
      [product_name, category, unit_price]
    );

    return res.json({ message: "Product added successfully" });
  } catch (err) {
    return res.status(500).json(err);
  }
};

// ============ Revenue by Category ============
export const revenueByCategory = async (req: Request, res: Response) => {
  try {
    const [rows]: any = await db.query(`
      SELECT products.category, 
             SUM(order_items.quantity * order_items.unit_price) AS total_revenue
      FROM products
      JOIN order_items ON products.id = order_items.product_id
      GROUP BY products.category
    `);

    return res.json(rows);
  } catch (err) {
    return res.status(500).json(err);
  }
};

// ============ Items Sold per Product ============
export const itemsSold = async (req: Request, res: Response) => {
  try {
    const [rows]: any = await db.query(`
      SELECT products.product_name,
             SUM(order_items.quantity) AS total_items_sold
      FROM products
      JOIN order_items ON products.id = order_items.product_id
      GROUP BY products.product_name
    `);

    return res.json(rows);
  } catch (err) {
    return res.status(500).json(err);
  }
};
// ============ Get All Product ============

export const getAllProducts = async (req: Request, res: Response) => { 
  try{

    const [rows]: any = await db.query(`
      SELECT * FROM products
    `);
    return res.json(rows);
  }
  catch (err) {
    return res.status(500).json(err);
  }
}
