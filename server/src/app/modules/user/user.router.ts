import express from "express";
import { useController } from "./user.controller.ts";

const router = express.Router();

// user status update...
router.patch("/:id", useController.userCreated);

export const userRouter = router;
