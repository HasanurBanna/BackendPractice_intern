import { prisma } from "../../../lib/prisma.ts";
import { IUser } from "./user.interface.ts";

const userCreated = async (data: IUser) => {
 
};

export const userService = {
  userCreated,
};
