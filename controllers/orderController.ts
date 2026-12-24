import { Request, Response } from "express";

//Create order
//POST /api/orders
export const createOrder = async (req: Request, res: Response) => {
  const { items, shippingAddress, paymentMethod } = req.body;

  // Checl if order items are empty
  if (!items || items.length === 0) {
  }
};
