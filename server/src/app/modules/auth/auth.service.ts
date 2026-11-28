import { AppError } from "../../../errors/AppError.ts";
import { prisma } from "../../../lib/prisma.ts";
import { comparePassword, hashPassword } from "../../../utils/hashPassword.ts";
import type { IUserLog, IUserReg } from "./auth.interface.ts";

const userRegistration = async (data: IUserReg) => {
  const existingUser = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  });

  if (existingUser) {
    throw new AppError("Email already exists", 409);
  }

  if (!data.name) {
    throw new AppError("Name is required", 400);
  }
  if (!data.email) {
    throw new AppError("Email is required", 400);
  }
  if (!data.imageUrl) {
    throw new AppError("Image is required", 400);
  }

  // Bcrypt Password
  const hashPass = await hashPassword(data.password);

  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: hashPass,
      imageUrl: data.imageUrl,
    },
  });

  return user;
};

const userLogin = async (data: IUserLog) => {
  const user = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  });

  if (!data.email) {
    throw new AppError("Email is required", 400);
  }

  if (!data.password) {
    throw new AppError("Password is required", 400);
  }

  if (!user) {
    throw new AppError("Unauthorized", 401);
  }

  // Chack Valid Password
  const isValidPassword = await comparePassword(data.password, user.password);

  // Created Token
};

export const authService = {
  userRegistration,
  userLogin,
};
