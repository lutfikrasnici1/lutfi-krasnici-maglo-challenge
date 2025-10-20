"use client";
import React from "react";
import Link from "next/link";
import magloLogo from "@/public/maglo_logo.png";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { CloseIcon, ExitIcon, HelpIcon } from "./icons";
import { logOutUser } from "@/app/actions/user.actions";
import toast from "react-hot-toast";
import { Route, routes } from "@/app/const/routes";

const SidebarItem = ({
  route,
  isActive = false,
}: {
  route: Route;
  isActive?: boolean;
}) => {
  const Icon = route.icon;
  return (
    <Link
      onClick={route?.onClick?.bind(null)}
      className={`cursor-pointer relative flex items-center justify-start gap-3 
        rounded-[10px] py-3.5 px-5 font-semibold 
        transition-all duration-150 ease-in-out 
        disabled:cursor-not-allowed disabled:opacity-80 ${
          isActive
            ? "bg-primary hover:bg-primary/80 text-foreground "
            : "bg-transparent hover:bg-gray-3 text-2"
        }`}
      key={route.path}
      href={route.path}
    >
      {Icon && <Icon />}
      {route.title}
    </Link>
  );
};

export const Sidebar = () => {
  const router = useRouter();
  const pathName = usePathname();

  const onLogOut = async () => {
    const response = await logOutUser();
    if (response?.success) {
      toast.success(response.message);
      router.replace("/auth/sign-in");
    }
  };

  return (
    <div
      id="navbar"
      className="h-screen md:flex flex-col w-full max-w-[75%] md:max-w-[250px] bg-gray-1 px-6 py-[30px] absolute md:fixed top-0 left-0 hidden transition-all"
    >
      <div className="flex flex-row items-start">
        <Image src={magloLogo} alt="Maglo logo" width={122} className="mb-20" />
        <CloseIcon
          className="w-5 h-5 md:hidden ml-auto"
          onClick={() => {
            document.getElementById("navbar")?.classList.toggle("hidden");
          }}
        />
      </div>

      <div className="flex flex-col gap-1 flex-1">
        {routes.map((route) => (
          <SidebarItem
            key={route.path}
            route={route}
            isActive={pathName === route.path}
          />
        ))}
      </div>

      <div className="mt-auto mb-30 w-full h-10 ">
        <SidebarItem
          route={{
            path: "/help",
            title: "Help",
            icon: HelpIcon,
          }}
          isActive={pathName === "/help"}
        />
        <SidebarItem
          route={{
            path: "#",
            title: "Log Out",
            icon: ExitIcon,
            onClick: onLogOut,
          }}
        />
      </div>
    </div>
  );
};
