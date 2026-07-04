"use server";

import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";

export async function signup(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  //check if user already exists
  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    redirect("/login?message=This%20user%20is%20already%20signed%20up%20please%20login%20with%20it");
  }


  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
    },
  });

  // Generate JWT
//   const token = jwt.sign(
//     {
//       id: user.id,
//       email: user.email,
//     },
//     process.env.JWT_SECRET!,
//     {
//       expiresIn: "7d",
//     }
//   );

//   // Save cookie
//   const cookieStore = await cookies();

//   cookieStore.set("token", token, {
//     httpOnly: true,
//     secure: process.env.NODE_ENV === "production",
//     sameSite: "lax",
//     maxAge: 60 * 60 * 24 * 7, // 7 days
//     path: "/",
//   });

  redirect("/login?message=Account%20created%20successfully.%20Please%20sign%20in.");
}