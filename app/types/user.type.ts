export type User = {
  id: string;

  fullName: string;

  email: string;

  role: "user" | "admin";

  lastLoginAt: Date;

  lastLoginIP: string;

  createdAt: Date;

  updatedAt: Date;
};
