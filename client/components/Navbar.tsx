"use client";

import { SignOutButton } from "@clerk/nextjs";
import { usePathname } from "next/navigation";
import React from "react";
import { Home, ChevronRight, LogOut } from "lucide-react";

export default function Navbar() {
  const pathName = usePathname();
  const pathSegments = pathName.split("/").filter((segment) => segment);

  return (
    <div className="w-full flex justify-between items-center bg-white border-b border-gray-200 shadow-md px-6 py-3 sticky top-0 z-30">
      {/* Left: Breadcrumb */}
      <div className="flex items-center gap-2 text-sm font-medium text-gray-600 overflow-x-auto">
        <Home className="w-4 h-4 text-blue-500 flex-shrink-0" />
        <span className="hover:text-blue-500 cursor-pointer transition">
          Dashboard
        </span>

        {pathSegments.map((segment, index) => (
          <React.Fragment key={index}>
            <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <span className="capitalize hover:text-blue-500 cursor-pointer transition">
              {segment.replace(/-/g, " ")}
            </span>
          </React.Fragment>
        ))}
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-4">
        <SignOutButton>
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-red-50 hover:text-red-600 hover:border-red-300 transition">
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </SignOutButton>
      </div>
    </div>
  );
}
