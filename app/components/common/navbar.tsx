"use client";
import React, { useMemo } from "react";
import {
  CaretIcon,
  HamburgerMenuIcon,
  NotificationsIcon,
  SearchIcon,
} from "./icons";
import mockUserImage from "@/public/mock-user.png";
import Image from "next/image";
import { User } from "@/app/types/user.type";
import { usePathname } from "next/navigation";
import { routes } from "@/app/const/routes";

export const Navbar = ({ user }: { user: User | undefined }) => {
  const pathname = usePathname();

  const title = useMemo(() => {
    const currentRoute = routes.find((r) => r.path === pathname);
    return currentRoute?.title ?? "";
  }, [pathname]);

  return (
    <div className="w-full flex flex-row items-center ">
      <HamburgerMenuIcon
        className="w-5 h-5 mr-3 md:hidden text-1 "
        onClick={() => {
          document.getElementById("navbar")?.classList.toggle("hidden");
        }}
      />
      <h1 className=" font-semibold text-[25px] leading-[100%] text-foreground ">
        {title}
      </h1>

      <div className="ml-auto flex flex-row items-center gap-x-5 md:gap-x-[45px]">
        <div className="flex flex-row gap-x-5  md:gap-x-[45px]">
          <SearchIcon className="text-2 hover:text-1 cursor-pointer" />
          <NotificationsIcon className="text-2 hover:text-1 cursor-pointer" />
        </div>

        <div className="bg-gray-1 p-1.5 rounded-[100px] flex flex-row items-center gap-x-3 cursor-pointer">
          <Image
            className="rounded-full"
            src={mockUserImage}
            width={36}
            height={36}
            alt="User image"
          />
          <span className="font-kumbh font-semibold text-sm leading-[100%] text-1">
            {user?.fullName}
          </span>
          <CaretIcon />
        </div>
      </div>
    </div>
  );
};
