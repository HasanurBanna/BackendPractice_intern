import { prisma } from "../../../lib/prisma.ts";
import { comparePassword, hashPassword } from "../../../utils/hashPassword.ts";
import type { IUserLog, IUserReg } from "./auth.interface.ts";

const userRegistration = async (data: IUserReg) => {
  const existingGmail = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  });

  if (existingGmail) {
    throw new Error("User Already Created");
  }

  if (!data.name) {
    throw new Error("Please Enter Your Name");
  }
  if (!data.email) {
    throw new Error("Please Enter Your Email");
  }
  if (!data.imageUrl) {
    throw new Error("Please Import Your Image");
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
    throw new Error("Enter your Email");
  }

  if (!data.password) {
    throw new Error("Enter your Password");
  }

  if (!user) {
    throw new Error("UnAthorized");
  }

  // Chack Valid Password
  const isValidPassword = await comparePassword(data.password, user.password);
};

export const authService = {
  userRegistration,
  userLogin,
};
