// components/Sidebar.jsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bus,
  LayoutDashboard,
  Users,
  UserCog,
  LogOut,
  Settings,
  Menu,
  X,
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    {
      href: "/dashboard",
      label: "Dashboard",
      icon: <LayoutDashboard size={20} />,
      color: "from-purple-500 to-purple-600",
    },
    {
      href: "/dashboard/buses",
      label: "Buses",
      icon: <Bus size={20} />,
      color: "from-green-400 to-green-500",
    },
    {
      href: "/dashboard/driver",
      label: "Drivers",
      icon: <UserCog size={20} />,
      color: "from-blue-400 to-blue-500",
    },
    {
      href: "/dashboard/conductor",
      label: "Conductors",
      icon: <Users size={20} />,
      color: "from-pink-400 to-pink-500",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Mobile Menu Toggle */}
      <div className="md:hidden flex justify-between  items-center bg-white p-4 border-b border-gray-200">
        <Link href="/" className="text-xl font-bold text-gray-800">
          Next<span className="text-blue-500">Stop</span>
        </Link>
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`
          fixed md:static top-0 left-0 h-full w-64 bg-white border-r  border-gray-200 shadow-xl z-50
          transform md:translate-x-0 transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        {/* Branding */}
        <div className="flex items-center justify-center py-6 border-b border-gray-200">
          <Link
            href="/"
            className="text-2xl font-bold font-serif text-gray-800"
          >
            Next<span className="text-blue-500">Stop</span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col mt-6 gap-2 px-4">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-4 px-4 py-3 rounded-lg font-medium text-gray-700 transition-all duration-200 ${
                  isActive
                    ? `bg-gradient-to-r ${link.color} text-white shadow-md`
                    : "hover:bg-gray-100 hover:text-gray-900"
                }`}
                onClick={() => setIsOpen(false)} // close menu on mobile after click
              >
                {link.icon}
                <span className="flex-1">{link.label}</span>
                {isActive && (
                  <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Divider */}
        <div className="border-t border-gray-200 my-4 mx-4"></div>

        {/* Footer */}
        <div className="mt-auto px-4 flex flex-col gap-3 pb-6">
          <Link
            href="/dashboard/settings"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100 transition-all"
          >
            <Settings size={20} /> Settings
          </Link>
          <button className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-red-100 hover:text-red-600 transition-all">
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </div>

      {/* Overlay for Mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </div>
  );
}
