export interface IUser {
  name: string;
  email: string;
  password: string;
  role: "admin" | "user";
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}
