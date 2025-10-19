"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import googleLogo from "@/public/Google.svg";
import { Input } from "@/app/components/common/input";
import { Button } from "@/app/components/common/button";
import underLineVector from "@/public/underline_vector.svg";
import { SubmitHandler, useForm } from "react-hook-form";
import { loginUser } from "@/app/actions/user.actions";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

type SignInFormInputs = {
  email: string;
  password: string;
};

export default function SignInForm() {
  const router = useRouter();
  const form = useForm<SignInFormInputs>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit: SubmitHandler<SignInFormInputs> = async (data) => {
    const response = await loginUser(data);

    if (response?.success) {
      toast.success(response?.message);
      router.replace("/");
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
        id="email"
        type="email"
        label="Email"
        autoComplete="email"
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
        {...form.register("password", {
          required: { value: true, message: "Please type your password" },
        })}
      />

      <div className="grid grid-cols-1">
        <Button
          loading={form.formState.isSubmitting}
          type="submit"
          className="mt-6"
        >
          Sign In
        </Button>
        <Button
          type="button"
          disabled={form.formState.isSubmitting}
          className="mt-4 flex flex-row items-center justify-center gap-x-2.5 border border-gray-3 bg-white hover:!bg-gray-3"
        >
          <span className="flex flex-row gap-x-2.5">
            <Image src={googleLogo} alt="Google Logo" />
            Sign in with google
          </span>
        </Button>
        <span className="mt-6 text-center text-sm text-3 relative">
          Don’t have an account?{" "}
          <Link
            className="relative inline-block font-medium text-black"
            href="/auth/sign-up"
          >
            Sign up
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
