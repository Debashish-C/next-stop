"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { motion } from "framer-motion";
import { FiPlus, FiUser } from "react-icons/fi";

interface Driver {
  id?: string;
  name: string;
  licenceNo: string;
  pendingAmount: string;
  status: boolean;
  managerId: string;
}

export default function DriversPage() {
  const { user } = useUser();
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");
  const [formData, setFormData] = useState<Driver>({
    name: "",
    licenceNo: "",
    pendingAmount: "",
    status: true,
    managerId: "",
  });

  // Fetch drivers
  useEffect(() => {
    const fetchDrivers = async () => {
      setLoading(true);
      try {
        const res = await fetch("http://localhost:5000/drivers", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ managerId: user?.id }),
        });
        const data = await res.json();
        setDrivers(Array.isArray(data) ? data : data.drivers || []);
      } catch (err) {
        console.error("Error fetching drivers:", err);
        setDrivers([]);
      } finally {
        setLoading(false);
      }
    };
    if (user?.id) fetchDrivers();
  }, [user]);

  // Add driver handler
  const handleAddDriver = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/drivers/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error("Failed to add driver");

      const newDriver = await res.json();
      setDrivers((prev) => [...prev, newDriver]);
      setFormData({
        name: "",
        licenceNo: "",
        pendingAmount: "",
        status: true,
        managerId: user?.id || "",
      });
      setShowModal(false);
    } catch (err) {
      console.error("Error adding driver:", err);
    }
  };

  const filteredDrivers = drivers.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.licenceNo.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8 bg-gray-50 min-h-screen flex flex-col gap-8">
      {/* Header + Search */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <FiUser /> Drivers
        </h1>
        <input
          type="text"
          placeholder="Search Driver / Licence..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-2 rounded-md border w-full sm:w-64 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Add Driver Button */}
      <div className="flex justify-end">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-md bg-gradient-to-r from-green-400 to-green-600 text-white shadow-md hover:brightness-110 transition"
        >
          <FiPlus /> Add Driver
        </motion.button>
      </div>

      {/* Driver Table */}
      <div className="overflow-x-auto bg-white rounded-xl shadow-md">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gradient-to-r from-blue-200 to-blue-300 text-gray-700">
            <tr>
              <th className="p-4 rounded-tl-lg">Name</th>
              <th className="p-4">Licence No</th>
              <th className="p-4">Pending Amount</th>
              <th className="p-4">Status</th>
              <th className="p-4 rounded-tr-lg">Action</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} className="text-center p-6">
                  Loading...
                </td>
              </tr>
            ) : filteredDrivers.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center p-6 text-gray-500">
                  No drivers found
                </td>
              </tr>
            ) : (
              filteredDrivers.map((driver, idx) => (
                <motion.tr
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className={`${
                    idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-gray-100`}
                >
                  <td className="p-4 font-mono">{driver.name}</td>
                  <td className="p-4 font-mono">{driver.licenceNo}</td>
                  <td className="p-4 font-medium">₹ {driver.pendingAmount}</td>
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-white text-sm ${
                        driver.status ? "bg-green-500" : "bg-red-400"
                      }`}
                    >
                      {driver.status ? "Working" : "Absent"}
                    </span>
                  </td>
                  <td className="p-4">
                    <Link
                      href={`/dashboard/driver/${driver.licenceNo}`}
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

      {/* Add Driver Modal */}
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
            <h2 className="text-xl font-bold mb-4">Add Driver</h2>
            <form onSubmit={handleAddDriver} className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="border p-2 rounded-md focus:ring-2 focus:ring-green-400"
                required
              />
              <input
                type="text"
                placeholder="Licence No"
                value={formData.licenceNo}
                onChange={(e) =>
                  setFormData({ ...formData, licenceNo: e.target.value })
                }
                className="border p-2 rounded-md focus:ring-2 focus:ring-green-400"
                required
              />
              <input
                type="number"
                placeholder="Pending Amount"
                value={formData.pendingAmount}
                onChange={(e) =>
                  setFormData({ ...formData, pendingAmount: e.target.value })
                }
                className="border p-2 rounded-md focus:ring-2 focus:ring-green-400"
              />
              <select
                value={formData.status ? "working" : "absent"}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    status: e.target.value === "working",
                  })
                }
                className="border p-2 rounded-md focus:ring-2 focus:ring-green-400"
              >
                <option value="working">Working</option>
                <option value="absent">Absent</option>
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
