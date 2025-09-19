"use client";

import React, { useEffect, useState } from "react";
import { useUser, useAuth } from "@clerk/nextjs";
import { motion } from "framer-motion";
import {
  FiTruck,
  FiUser,
  FiUsers,
  FiCreditCard,
  FiSettings,
} from "react-icons/fi";

export default function Dashboard() {
  const { user, isSignedIn } = useUser();

  const { getToken } = useAuth();

  const [busStats, setBusStats] = useState({ active: 0, maintenance: 0 });
  const [driverStats, setDriverStats] = useState({ active: 0, absent: 0 });
  const [conductorStats, setConductorStats] = useState({
    active: 0,
    absent: 0,
  });
  const [revenue, setRevenue] = useState(32000);
  const [maintenanceCost, setMaintenanceCost] = useState(3000);

  const busPercentage =
    busStats.active + busStats.maintenance > 0
      ? (busStats.active / (busStats.active + busStats.maintenance)) * 100
      : 0;
  const driverPercentage =
    driverStats.active + driverStats.absent > 0
      ? (driverStats.active / (driverStats.active + driverStats.absent)) * 100
      : 0;
  const conductorPercentage =
    conductorStats.active + conductorStats.absent > 0
      ? (conductorStats.active /
          (conductorStats.active + conductorStats.absent)) *
        100
      : 0;

  // useEffect(() => {
  //   if (isSignedIn && user) {
  //     const fetchStats = async () => {
  //       try {
  //         const res = await fetch("http://localhost:5173/dashboard/stats", {
  //           method: "POST",
  //           headers: { "Content-Type": "application/json" },
  //           body: JSON.stringify({ managerId: user.id }),
  //         });
  //         if (!res.ok) throw new Error("Failed to fetch stats");
  //         const data = await res.json();
  //         setBusStats(data.buses);
  //         setDriverStats(data.drivers);
  //         setConductorStats(data.conductors);
  //         setRevenue(data.revenue);
  //         setMaintenanceCost(data.maintenance);
  //       } catch (error) {
  //         console.error("Error fetching stats:", error);
  //       }
  //     };
  //     fetchStats();
  //   }
  // }, [isSignedIn, user, getToken]);

  return (
    <div className="p-8 flex flex-col gap-8 bg-gray-50 min-h-screen">
      {/* Top Stats Cards */}
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
        <DashboardCard
          title="Revenue"
          value={`₹${revenue.toLocaleString()}`}
          icon={<FiCreditCard className="text-green-500" />}
          percentage={5}
          subtitle="from last week"
          bg="bg-gradient-to-r from-green-100 to-green-200"
        />
        <DashboardCard
          title="Maintenance"
          value={`₹${maintenanceCost.toLocaleString()}`}
          icon={<FiSettings className="text-red-500" />}
          percentage={-2}
          subtitle="from last week"
          bg="bg-gradient-to-r from-red-100 to-red-200"
        />
        <StatProgressCard
          title="Buses"
          icon={<FiTruck className="text-blue-500" />}
          active={busStats.active}
          inactive={busStats.maintenance}
          percentage={busPercentage}
        />
        <StatProgressCard
          title="Drivers"
          icon={<FiUser className="text-yellow-500" />}
          active={driverStats.active}
          inactive={driverStats.absent}
          percentage={driverPercentage}
        />
      </div>

      {/* Conductor Card */}
      <div className="md:w-1/2 w-full">
        <StatProgressCard
          title="Conductors"
          icon={<FiUsers className="text-purple-500" />}
          active={conductorStats.active}
          inactive={conductorStats.absent}
          percentage={conductorPercentage}
        />
      </div>

      {/* Upcoming Trips */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-xl font-semibold mb-4">Upcoming Trips</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-blue-100">
              <tr>
                <th className="p-3 rounded-tl-lg">Bus</th>
                <th className="p-3">Route</th>
                <th className="p-3">Departure</th>
                <th className="p-3 rounded-tr-lg">Seats</th>
              </tr>
            </thead>
            <tbody>
              <tr className="hover:bg-gray-50 border-b">
                <td className="p-3">BUS-101</td>
                <td className="p-3">Bhopal → Indore</td>
                <td className="p-3">10:30 AM</td>
                <td className="p-3">34 / 40</td>
              </tr>
              <tr className="hover:bg-gray-50 border-b">
                <td className="p-3">BUS-202</td>
                <td className="p-3">Delhi → Agra</td>
                <td className="p-3">1:00 PM</td>
                <td className="p-3">22 / 40</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Modern Dashboard Card
function DashboardCard({ title, value, icon, percentage, subtitle, bg }: any) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className={`p-6 rounded-xl shadow-lg flex flex-col gap-2 ${bg}`}
    >
      <div className="flex items-center gap-3">
        <div className="text-2xl">{icon}</div>
        <h2 className="text-lg font-semibold">{title}</h2>
      </div>
      <h3 className="text-2xl font-bold">{value}</h3>
      <p
        className={`text-sm ${
          percentage >= 0 ? "text-green-500" : "text-red-500"
        }`}
      >
        {percentage >= 0 ? `+${percentage}%` : `${percentage}%`} {subtitle}
      </p>
      <button className="mt-4 px-4 py-2 rounded-md bg-blue-500 text-white hover:bg-blue-600 transition">
        View Details
      </button>
    </motion.div>
  );
}

// Modern Stat Progress Card
function StatProgressCard({ title, active, inactive, percentage, icon }: any) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="p-6 bg-white rounded-xl shadow-lg flex flex-col gap-3"
    >
      <div className="flex items-center gap-2">
        <div className="text-xl">{icon}</div>
        <h2 className="font-semibold text-lg">{title}</h2>
      </div>
      <div className="w-full h-6 rounded-full bg-gray-200 mt-2 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1 }}
          className="h-full bg-blue-500 text-white text-xs flex items-center justify-center"
        >
          {percentage.toFixed(0)}%
        </motion.div>
      </div>
      <div className="flex justify-between text-sm mt-2">
        <span>Active: {active}</span>
        <span>Inactive: {inactive}</span>
      </div>
    </motion.div>
  );
}
