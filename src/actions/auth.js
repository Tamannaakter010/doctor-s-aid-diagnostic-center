// src/actions/auth.js
"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import { startSession, endSession, getSession } from "@/lib/auth";

const text = (formData, key) => String(formData.get(key) ?? "").trim();

// Only allow paths inside this site
const safePath = (path) =>
  path.startsWith("/") && !path.startsWith("//") && !path.includes("\\") ? path : "";

export async function login(_state, formData) {
  const email = text(formData, "email").toLowerCase();
  const password = String(formData.get("password") ?? "");
  const callbackUrl = safePath(text(formData, "callbackUrl"));

  if (!email || !password) return { error: "Email and password are required", email };

  await dbConnect();
  const user = await User.findOne({ email }).select("+password");

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return { error: "Wrong email or password", email };
  }

  await startSession({ id: user._id.toString(), name: user.name, role: user.role });

  if (user.role === "admin") redirect(callbackUrl || "/admin");
  redirect(callbackUrl.startsWith("/admin") ? "/" : callbackUrl || "/");
}

export async function register(_state, formData) {
  const values = {
    name: text(formData, "name"),
    email: text(formData, "email").toLowerCase(),
    phone: text(formData, "phone"),
  };
  const password = String(formData.get("password") ?? "");

  if (!values.name || !/^\S+@\S+\.\S+$/.test(values.email)) {
    return { error: "Enter your name and a valid email", values };
  }
  if (password.length < 8) {
    return { error: "Password must be at least 8 characters", values };
  }

  await dbConnect();
  let user;
  try {
    // role is never read from the form, so new users are always patients
    user = await User.create({ ...values, password: await bcrypt.hash(password, 10) });
  } catch (err) {
    if (err.code === 11000) return { error: "This email is already registered", values };
    throw err;
  }

  await startSession({ id: user._id.toString(), name: user.name, role: user.role });
  redirect("/");
}

export async function logout() {
  await endSession();
  redirect("/login");
}

// Used by the Navbar to show Login or Dashboard
export async function getCurrentUser() {
  const session = await getSession();
  return session ? { id: session.id, name: session.name, role: session.role } : null;
}