import React from "react";
import SignupForm from "../../../components/auth/sign-up/sign-up-form";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Maglo. Sign up",
};

export default function Page() {
  return (
    <div className="flex flex-col">
      <div className="mb-6">
        <h1 className=" font-semibold text-3xl leading-[100%] text-foreground mb-2">
          Create new account
        </h1>
        <p className=" text-base leading-[100%] text-3 ">
          Welcome back! Please enter your details
        </p>
      </div>

      <SignupForm />
    </div>
  );
}
