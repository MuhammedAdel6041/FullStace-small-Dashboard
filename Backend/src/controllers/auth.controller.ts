import { Request, Response } from "express";
import { db } from "../config/db";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/jwt";

export const signup = async (req: Request, res: Response) => {
  try {
    const { first_name, last_name, email, phone, password } = req.body;

    const [existing]: any = await db.query(
      "SELECT * FROM customers WHERE email = ?",
      [email]
    );

    if (existing.length > 0)
      return res.status(400).json({ message: "Email already exists" });

    const hashed = await bcrypt.hash(password, 10);

    await db.query(
      "INSERT INTO customers (first_name, last_name, email, phone, password) VALUES (?, ?, ?, ?, ?)",
      [first_name, last_name, email, phone, hashed]
    );

    return res.json({ message: "Customer registered successfully" });
  } catch (err) {
    return res.status(500).json(err);
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const [rows]: any = await db.query(
      "SELECT * FROM customers WHERE email = ?",
      [email]
    );



    if (rows.length === 0)
      return res.status(400).json({ message: "Invalid email" });

    const customer = rows[0];

    const match = await bcrypt.compare(password, customer.password);
    if (!match)
      return res.status(400).json({ message: "Invalid password" });

    const token = generateToken(customer.id);

    return res.json({ token, customer });
  } catch (err) {
    return res.status(500).json(err);
  }
};
