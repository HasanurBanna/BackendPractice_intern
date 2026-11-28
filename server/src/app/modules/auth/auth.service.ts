import { prisma } from "../../../lib/prisma.ts";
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
  

  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: data.password,
      imageUrl: data.imageUrl,
    },
  });

  return user;
};

const userLogin = async (data: IUserLog) => {
  const existingGmail = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  });

  if(!existingGmail){
     throw new Error("UnAthorized")
  }

  if(!data.email){
    throw new Error("Enter your Email")
  }

  if(!data.password){
    throw new Error("Enter your Password")
  }
};

export const authService = {
  userRegistration,
  userLogin,
};
