"use client";

import { SignedOut, SignUpButton, useUser, UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  FiTrendingUp,
  FiTruck,
  FiCreditCard,
  FiClock,
  FiUsers,
} from "react-icons/fi";

export default function Home() {
  const { user, isSignedIn } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (isSignedIn && user) {
      const registerUser = async () => {
        try {
          await fetch("http://localhost:5173/user/register-user", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              id: user.id,
              email: user.primaryEmailAddress?.emailAddress,
              name: user.fullName,
            }),
          });
          router.push("/dashboard");
        } catch (error) {
          console.error("Error registering user:", error);
        }
      };
      registerUser();
    }
  }, [isSignedIn, user, router]);

  const stats = [
    { title: "Active Buses", value: 12, icon: <FiTruck size={32} /> },
    { title: "Active Drivers", value: 24, icon: <FiUsers size={32} /> },
    {
      title: "Monthly Revenue",
      value: "₹32,000",
      icon: <FiCreditCard size={32} />,
    },
    { title: "Maintenance Alerts", value: 5, icon: <FiTrendingUp size={32} /> },
  ];

  return (
    <div className="w-full flex flex-col font-sans bg-gradient-to-b from-gray-50 to-gray-100 min-h-screen relative overflow-x-hidden">
      {/* Background subtle shapes */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-br from-blue-100 via-purple-50 to-green-50 -z-10"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-gradient-to-br from-purple-200 to-pink-100 opacity-30 rounded-full blur-3xl -z-10"></div>
      <div className="absolute -top-32 -left-32 w-80 h-80 bg-gradient-to-br from-green-200 to-blue-100 opacity-30 rounded-full blur-3xl -z-10"></div>

      {/* Navbar */}
      <nav className="w-full flex justify-between items-center px-6 py-4 bg-white/80 backdrop-blur-md shadow-md fixed top-0 z-50">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          NEXT<span className="text-green-500">STOP</span>
        </Link>
        <div className="flex items-center gap-4">
          <SignedOut>
            <SignUpButton>
              <button className="px-4 py-2 font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition">
                Log In / Sign Up
              </button>
            </SignUpButton>
          </SignedOut>
          <UserButton />
        </div>
      </nav>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full flex flex-col-reverse lg:flex-row items-center justify-between text-center lg:text-left pt-32 px-6 lg:px-20 gap-12 relative"
      >
        <div className="flex flex-col gap-6 max-w-lg relative z-10">
          <motion.h1
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-green-500 to-indigo-500"
          >
            Manage Your Fleet Professionally
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-700 sm:text-lg"
          >
            Real-time tracking, automated maintenance alerts, driver management,
            and revenue optimization — all in one platform.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link href="/dashboard">
              <button className="mt-2 px-8 py-3 bg-gradient-to-br from-amber-400 to-red-500 text-white font-bold rounded-lg shadow-lg hover:scale-105 transition-transform">
                Get A Free Demo
              </button>
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative z-10"
        >
          <Image
            src="/dashboard.png"
            width={700}
            height={400}
            alt="Dashboard Preview"
            className="rounded-xl shadow-2xl"
          />
        </motion.div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mt-20 flex flex-col gap-12 max-w-6xl mx-auto px-6 text-center"
      >
        <h2 className="text-3xl font-semibold text-gray-800">Core Features</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {[
            {
              icon: FiTrendingUp,
              color: "from-blue-400 to-blue-600",
              title: "Real-time Tracking",
              desc: "Monitor your buses and drivers live on the map.",
            },
            {
              icon: FiTruck,
              color: "from-green-400 to-green-600",
              title: "Maintenance Alerts",
              desc: "Get automatic notifications for scheduled maintenance.",
            },
            {
              icon: FiCreditCard,
              color: "from-yellow-400 to-yellow-600",
              title: "Payment Management",
              desc: "Track staff payments and manage revenue effortlessly.",
            },
            {
              icon: FiClock,
              color: "from-red-400 to-red-600",
              title: "Scheduling & Routes",
              desc: "Optimize routes and schedules for your buses easily.",
            },
          ].map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow"
              >
                <div
                  className={`p-4 rounded-full bg-gradient-to-br ${feature.color} mb-4`}
                >
                  <Icon size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mt-20 w-full py-12 px-6 bg-gradient-to-r from-gray-100 to-gray-50 flex flex-col items-center gap-12"
      >
        <h2 className="text-3xl font-semibold text-gray-800 mb-8">
          Live Dashboard Stats
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl w-full">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center p-6 bg-white rounded-xl shadow-lg"
            >
              <div className="text-blue-500 mb-3">{stat.icon}</div>
              <h3 className="text-2xl font-bold">{stat.value}</h3>
              <p className="text-gray-600 text-sm">{stat.title}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mt-20 p-12 bg-gradient-to-r from-purple-600 to-indigo-500 text-white rounded-xl shadow-xl text-center max-w-4xl mx-auto relative overflow-hidden"
      >
        <div className="absolute -top-16 -right-16 w-64 h-64 bg-white/20 rounded-full blur-3xl"></div>
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Ready to take control of your fleet?
        </h2>
        <p className="mb-6 text-lg sm:text-xl">
          Sign up today and experience the difference with our smart management
          platform.
        </p>
        <Link href="/dashboard">
          <button className="px-8 py-3 font-bold rounded-lg bg-white text-purple-700 hover:scale-105 transition-transform">
            Get Started Now
          </button>
        </Link>
      </motion.section>

      {/* Footer */}
      <footer className="mt-24 w-full border-t border-gray-200 py-8 text-center text-sm text-gray-500">
        <div className="flex flex-col items-center gap-4">
          <p>
            &copy; {new Date().getFullYear()} NEXT STOP. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-gray-500">
            <Link href="#" className="hover:text-gray-700">
              Privacy Policy
            </Link>
            <span className="text-gray-400">|</span>
            <Link href="#" className="hover:text-gray-700">
              Terms of Service
            </Link>
            <span className="text-gray-400">|</span>
            <Link href="#" className="hover:text-gray-700">
              Contact Us
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
