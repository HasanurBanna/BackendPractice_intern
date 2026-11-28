import type { Request, Response } from "express";
import { userService } from "./user.service.ts";

const userCreated = async (req: Request, res: Response) => {
  const data = req.body;
  const result = await userService.userCreated(data);
};

export const useController = {
    userCreated
}