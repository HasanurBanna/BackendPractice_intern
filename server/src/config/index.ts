import dotenv from "dotenv";
import path from "path";

dotenv.config({
  path: path.join(process.cwd(), ".env"),
});

const config = {
  port: process.env.PORT || 80000,
  DEV: process.env.NODE_ENV || "",
};

export default config;
