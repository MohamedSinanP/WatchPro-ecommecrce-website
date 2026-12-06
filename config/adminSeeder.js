import bcrypt from "bcrypt";
import Admin from "../models/adminModel.js";

const createAdmin = async () => {
  try {
    const username = process.env.ADMIN_USERNAME;
    const password = process.env.ADMIN_PASSWORD;

    if (!username || !password) {
      throw new Error("Admin environment variables are missing");
    }

    // Check whether an admin already exists
    const existingAdmin = await Admin.findOne({
      username
    });

    if (existingAdmin) {
      console.log("Admin already exists");
      return;
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create admin
    await Admin.create({
      username,
      password: hashedPassword,
    });

    console.log("Admin created successfully");
  } catch (error) {
    console.error("Admin initialization failed:", error);
    throw error;
  }
};

export default createAdmin;