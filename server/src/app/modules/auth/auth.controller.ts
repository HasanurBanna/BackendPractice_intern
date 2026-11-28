import type { Request, Response } from "express";
import { authService } from "./auth.service.ts";
import catchAsync from "../../../shared/catchAsync.ts";
import { sendResponse } from "../../../shared/sendResponse.ts";

const userRegistration = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;
  const result = await authService.userRegistration(data);

  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "You Accout Created",
  });
});

const userLogin = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;
  const result = await authService.userLogin(data);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Login Successfully",
  });
});

export const authController = {
  userRegistration,
  userLogin,
};
