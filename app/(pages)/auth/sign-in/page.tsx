import React from "react";
import SignInForm from "../../../components/auth/sign-in/sign-in-form";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Maglo. Sign in",
};

export default function Page() {
  return (
    <div className="flex flex-col">
      <div className="mb-6">
        <h1 className=" font-semibold text-3xl leading-[100%] text-foreground mb-2">
          Sign In
        </h1>
        <p className=" text-base leading-[100%] text-3 ">
          Welcome back! Please enter your details
        </p>
      </div>

      <SignInForm />
    </div>
  );
}
