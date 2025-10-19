"use client";
import { Input } from "@/app/components/common/input";
import React from "react";
import googleLogo from "@/public/Google.svg";
import Image from "next/image";
import { Button } from "@/app/components/common/button";
import Link from "next/link";
import underLineVector from "@/public/underline_vector.svg";
import { SubmitHandler, useForm } from "react-hook-form";
import { registerUser } from "@/app/actions/user.actions";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

type SignupFormInputs = {
  fullName: string;
  email: string;
  password: string;
};

export default function SignupForm() {
  const router = useRouter();
  const form = useForm<SignupFormInputs>({
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
    },
  });

  const onSubmit: SubmitHandler<SignupFormInputs> = async (data) => {
    const response = await registerUser(data);
    if (response && response?.success) {
      toast.success(response?.message);
      router.push("/auth/sign-in");
    } else {
      toast.error(response?.message);
    }
  };

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="flex flex-col gap-1"
    >
      <Input
        id="fullName"
        type="text"
        label="Full Name"
        disabled={form.formState.isSubmitting}
        error={form.formState.errors.fullName?.message}
        placeholder="Full Name"
        {...form.register("fullName", {
          required: { value: true, message: "Please type your full name" },
        })}
      />
      <Input
        id="email"
        type="email"
        label="Email"
        disabled={form.formState.isSubmitting}
        error={form.formState.errors.email?.message}
        placeholder="example@gmail.com"
        {...form.register("email", {
          required: { value: true, message: "Please type your email" },
          pattern: {
            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
            message: "Invalid email address",
          },
        })}
      />

      <Input
        id="password"
        type="password"
        label="Password"
        disabled={form.formState.isSubmitting}
        error={form.formState.errors.password?.message}
        placeholder="⏺ ⏺ ⏺ ⏺ ⏺ ⏺"
        autoComplete="current-password"
        {...form.register("password", {
          validate: (val) => {
            const hasUppercase = /[A-Z]/.test(val);
            const hasLowercase = /[a-z]/.test(val);
            const hasNumber = /[0-9]/.test(val);

            if (!hasUppercase || !hasLowercase || !hasNumber) {
              return "Password must contain at least one lowercase letter, one uppercase letter, and one number.";
            }

            return true;
          },
          minLength: {
            value: 8,
            message: "Password must be at least 8 characters long.",
          },
        })}
      />

      <div className="grid grid-cols-1">
        <Button
          loading={form.formState.isSubmitting}
          type="submit"
          className="mt-6 font-semibold"
        >
          Create Account
        </Button>
        <Button
          type="submit"
          className="mt-4 flex flex-row items-center justify-center gap-x-2.5 border border-gray-3 bg-white hover:!bg-gray-3"
        >
          <span className="flex flex-row gap-x-2.5">
            <Image src={googleLogo} alt="Google Logo" />
            Sign in with google
          </span>
        </Button>
        <span className="mt-6 text-center text-sm text-3 relative">
          Already have an account?{" "}
          <Link
            className="relative inline-block font-medium text-black"
            href="/auth/sign-in"
          >
            Sign in
            <Image
              className="absolute left-0 bottom-0 w-full translate-y-[14px]"
              src={underLineVector}
              alt="Underline vector"
            />
          </Link>
        </span>
      </div>
    </form>
  );
}
