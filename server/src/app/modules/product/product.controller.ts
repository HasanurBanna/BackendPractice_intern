import type { Request, Response } from "express";
import { productService } from "./product.service.ts";

const productCreated = async (req: Request, res: Response) => {
  const data = req.body;
  const result = await productService.productCreated(data);
};

export const productController = {
  productCreated,
};
