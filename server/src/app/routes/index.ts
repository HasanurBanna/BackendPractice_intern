import express from "express";
import { authRouter } from "../modules/auth/auth.route.ts";
import { userRouter } from "../modules/user/user.router.ts";
import { productRouter } from "../modules/product/product.route.ts";


const router = express.Router();

const routers = [
  {
    path: "/auth",
    route: authRouter,
  },

  {
    path: "/user",
    route: userRouter,
  },

  {
    path: "/product",
    route: productRouter,
  },
];

routers.forEach((r) => router.use(r.path, r.route));

export const allRoutes = router;
