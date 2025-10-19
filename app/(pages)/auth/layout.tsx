import Image from "next/image";
import React from "react";
import magloLogo from "@/public/maglo_logo.png";
import auth_banner from "@/public/auth_banner.png";
import { redirect } from "next/navigation";
import { getUserProfile } from "@/app/actions/user.actions";

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const response = await getUserProfile();

  if (response?.success) {
    redirect("/");
  }

  return (
    <div className="relative flex min-h-screen w-screen overflow-hidden">
      <div className="md:fixed md:right-0 md:top-0 md:h-full md:w-[47%] hidden md:block">
        <Image
          src={auth_banner}
          alt="Maglo auth banner"
          fill
          priority
          className="object-cover "
        />
      </div>

      <div className="flex w-full md:max-w-[53%] flex-col justify-between px-6 py-10 min-h-screen">
        <div className="relative w-full max-w-[400px] mx-auto">
          <Image
            src={magloLogo}
            alt="Maglo logo"
            width={122}
            className="sticky top-0 left-0 mb-10"
          />
        </div>

        <div className="flex flex-col justify-center items-center flex-1">
          <div className="w-full md:max-w-[400px]">{children}</div>
        </div>
      </div>
    </div>
  );
}
