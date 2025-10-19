import "./globals.css";
import { Inter } from "next/font/google";
import type { Metadata } from "next";
import Image from "next/image";
import magloLogo from "@/public/maglo_logo.png";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "404 - Page Not Found",
  description: "The page you are looking for does not exist.",
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={inter.className}>
      <body className="bg-gray-50 text-gray-800">
        <div className="h-screen w-screen flex flex-col items-center justify-center px-6">
          <Image
            src={magloLogo}
            alt="Maglo logo"
            width={200}
            className="mb-10 opacity-90 ml-7"
            priority
          />
          <h1 className="text-4xl font-semibold mb-4">404 - Page Not Found</h1>
          <p className="text-gray-600 text-center mb-8 max-w-md">
            Oops! The page you’re looking for doesn’t exist or has been moved.
          </p>
          <Link
            href="/"
            className="px-6 py-3 rounded-2xl bg-black text-white font-medium hover:bg-gray-800 transition-colors duration-200"
          >
            Go Home
          </Link>
        </div>
      </body>
    </html>
  );
}
