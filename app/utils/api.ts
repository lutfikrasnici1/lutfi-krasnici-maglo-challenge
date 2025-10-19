"use server";

import { cookies } from "next/headers";

const baseUrl = `${process.env.API_URL}/api`;

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type ApiResponse<T = unknown> = {
  success: boolean;
  message: string;
  error?: string;
  code?: string;
  data?: T;
};

interface RequestOptions {
  method: HttpMethod;
  headers: Record<string, string>;
  body?: BodyInit;
}

async function getHeaders(): Promise<Record<string, string>> {
  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  return headers;
}

export async function request<T = unknown>(
  method: HttpMethod,
  endpoint: string,
  payload?: object
): Promise<ApiResponse<T>> {
  const requestOptions: RequestOptions = {
    method,
    headers: await getHeaders(),
    body: payload ? JSON.stringify(payload) : undefined,
  };
  try {
    const response = await fetch(`${baseUrl}${endpoint}`, {
      ...requestOptions,
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`[${method}] ${endpoint} →`, error);
    throw error;
  }
}
