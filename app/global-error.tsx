"use client";

import Image from "next/image";
import magloLogo from "@/public/maglo_logo.png";
import { Button } from "./components/common/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
      <div className="mb-8">
        <Image src={magloLogo} alt="Maglo Logo" width={150} />
      </div>

      <div className="bg-white shadow-md rounded-lg p-8 max-w-md text-center">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Oops! Something went wrong.
        </h2>
        <p className="text-gray-600 mb-6">
          An unexpected error occurred. Please try again.
        </p>

        {error.message && (
          <p className="text-xs text-gray-400 mb-4 break-all">
            Error code: {error.message}
          </p>
        )}

        <Button className="w-full" onClick={reset}>
          Try Again
        </Button>
      </div>
    </div>
  );
}
