"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { motion } from "framer-motion";
import { FiPlus, FiTruck } from "react-icons/fi";

interface Bus {
  id?: number;
  number: string;
  company: string;
  revenue: string;
  maintanance: string;
  status: boolean;
  managerId: string;
}

export default function Page() {
  const { user } = useUser();
  const [buses, setBuses] = useState<Bus[]>([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");
  const [formData, setFormData] = useState<Bus>({
    number: "",
    company: "",
    revenue: "",
    maintanance: "",
    status: true,
    managerId: "",
  });

  // Fetch buses
  useEffect(() => {
    const fetchBuses = async () => {
      setLoading(true);
      try {
        const res = await fetch("http://localhost:5173/buses/get-buses", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ managerId: user?.id }),
        });
        const data = await res.json();
        console.log(data);
        setBuses(Array.isArray(data) ? data : data.buses || []);
      } catch (err) {
        console.error("Error fetching buses:", err);
        setBuses([]);
      } finally {
        setLoading(false);
      }
    };
    if (user?.id) fetchBuses();
  }, [user]);

  // Add bus handler
  const handleAddBus = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/buses/create-bus/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed to add bus");

      const newBus = await res.json();
      setBuses((prev) => [...prev, newBus]);
      setFormData({
        number: "",
        company: "",
        revenue: "",
        maintanance: "",
        status: true,
        managerId: user?.id || "",
      });
      setShowModal(false);
    } catch (err) {
      console.error("Error adding bus:", err);
    }
  };

  const filteredBuses = buses.filter(
    () => {
      console.log("searching ...");
    }
    // (bus) =>
    //   bus.number.toLowerCase().includes(search.toLowerCase()) ||
    //   bus.company.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8 bg-gray-50 min-h-screen flex flex-col gap-8">
      {/* Header + Search */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <FiTruck /> Buses
        </h1>
        <input
          type="text"
          placeholder="Search Bus / Company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-2 rounded-md border w-full sm:w-64 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Add Bus Button */}
      <div className="flex justify-end">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-md bg-gradient-to-r from-amber-400 to-amber-600 text-white shadow-md hover:brightness-110 transition"
        >
          <FiPlus /> Add Bus
        </motion.button>
      </div>

      {/* Bus Table */}
      <div className="overflow-x-auto bg-white rounded-xl shadow-md">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gradient-to-r from-blue-200 to-blue-300 text-gray-700">
            <tr>
              <th className="p-4 rounded-tl-lg">Bus Number</th>
              <th className="p-4">Company</th>
              <th className="p-4">Revenue</th>
              <th className="p-4">Maintenance</th>
              <th className="p-4">Status</th>
              <th className="p-4 rounded-tr-lg">Action</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="text-center p-6">
                  Loading...
                </td>
              </tr>
            ) : buses.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center p-6 text-gray-500">
                  No buses found
                </td>
              </tr>
            ) : (
              buses.map((bus, idx) => (
                <motion.tr
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className={`${
                    idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-gray-100`}
                >
                  <td className="p-4 font-mono">{bus.numberPlate}</td>
                  <td className="p-4 font-mono">{bus.company}</td>
                  <td className="p-4 font-medium">₹ {bus.revenue}</td>
                  <td className="p-4 font-mono">{bus.maintanance}</td>
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-white text-sm ${
                        bus.status ? "bg-green-500" : "bg-red-400"
                      }`}
                    >
                      {bus.status ? "Active" : "Maintenance"}
                    </span>
                  </td>
                  <td className="p-4">
                    <Link
                      href={`/dashboard/buses/${bus.id}`}
                      className="px-4 py-2 rounded-md bg-blue-500 text-white hover:bg-blue-400 transition"
                    >
                      Go
                    </Link>
                  </td>
                </motion.tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Add Bus Modal */}
      {showModal && (
        <motion.div
          className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="bg-white p-6 rounded-xl shadow-lg w-96"
          >
            <h2 className="text-xl font-bold mb-4">Add Bus</h2>
            <form onSubmit={handleAddBus} className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Bus Number"
                value={formData.number}
                onChange={(e) =>
                  setFormData({ ...formData, number: e.target.value })
                }
                className="border p-2 rounded-md focus:ring-2 focus:ring-blue-400"
                required
              />
              <input
                type="text"
                placeholder="Company"
                value={formData.company}
                onChange={(e) =>
                  setFormData({ ...formData, company: e.target.value })
                }
                className="border p-2 rounded-md focus:ring-2 focus:ring-blue-400"
                required
              />
              <input
                type="text"
                placeholder="Revenue"
                value={formData.revenue}
                onChange={(e) =>
                  setFormData({ ...formData, revenue: e.target.value })
                }
                className="border p-2 rounded-md focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="text"
                placeholder="Maintenance"
                value={formData.maintanance}
                onChange={(e) =>
                  setFormData({ ...formData, maintanance: e.target.value })
                }
                className="border p-2 rounded-md focus:ring-2 focus:ring-blue-400"
              />
              <select
                value={formData.status ? "active" : "maintanance"}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    status: e.target.value === "active",
                  })
                }
                className="border p-2 rounded-md focus:ring-2 focus:ring-blue-400"
              >
                <option value="active">Active</option>
                <option value="maintanance">Maintenance</option>
              </select>
              <div className="flex justify-between mt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="bg-gray-300 px-4 py-2 rounded-md hover:bg-gray-400 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-green-500 px-4 py-2 text-white rounded-md hover:bg-green-600 transition"
                >
                  Add
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
