"use server";

import { cookies } from "next/headers";
import { request } from "../utils/api";
import { User } from "../types/user.type";

export async function loginUser(payload: { email: string; password: string }) {
  const response = await request<{ accessToken: string; user: User }>(
    "POST",
    `/users/login`,
    payload
  );
  if (response?.success && response.data?.accessToken) {
    const cookieStore = await cookies();
    cookieStore.set("access_token", response.data.accessToken, {
      httpOnly: true,
      path: "/",
    });
  }
  return response;
}

export async function logOutUser() {
  const response = await request("POST", `/users/logout`);
  if (response?.success) {
    (await cookies()).delete("access_token");
  }
  return response;
}

export async function registerUser(payload: {
  fullName: string;
  email: string;
  password: string;
}) {
  return await request<Pick<User, "id" | "fullName" | "email">>(
    "POST",
    `/users/register`,
    payload
  );
}

export async function refreshToken() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("access_token");
  return await request<{ accessToken: string }>(
    "POST",
    `/users/refresh-token`,
    { accessToken }
  );
}

export async function getUserProfile() {
  return await request<User>("GET", `/users/profile`);
}
