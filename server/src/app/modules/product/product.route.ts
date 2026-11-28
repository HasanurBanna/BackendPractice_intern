import express from "express";
import { productController } from "./product.controller.ts";

const router = express.Router();

router.post("/", productController.productCreated);

// router.get(
//   "/",
//   // controller
// );

// router.post(
//   "/:id",
//   // controller
// );

// router.patch(
//   "/:id",
//   // controller
// );

export const productRouter = router;
