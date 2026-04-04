"use server";

import clientPromise from "@/lib/db";
import bcrypt from "bcrypt";

export const registerUser = async (payload) => {
  try {
    const client = await clientPromise;
    const db = client.db("nature_platter"); // db name

    const usersCollection = db.collection("users");

    // 1. check user exists
    const existingUser = await usersCollection.findOne({
      email: payload.email,
    });

    if (existingUser) {
      return { success: false, message: "User already exists" };
    }

    // 2. hash password
    const hashedPassword = await bcrypt.hash(payload.password, 10);

    // 3. create user object
    const newUser = {
      name: payload.name,
      email: payload.email,
      password: hashedPassword,
      createdAt: new Date(),
    };

    // 4. insert into DB
    const result = await usersCollection.insertOne(newUser);

    return { success: true, data: result };
  } catch (error) {
    console.log(error);
    return { success: false, message: "Something went wrong" };
  }
};
