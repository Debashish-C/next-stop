"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { motion } from "framer-motion";
import { FiPlus, FiUser } from "react-icons/fi";

interface Conductor {
  id?: string;
  name: string;
  employeeId: string; // changed field
  assignedBus: string; // changed field
  pendingSalary: string; // changed field
  status: boolean;
  managerId: string;
}

export default function ConductorsPage() {
  const { user } = useUser();
  const [conductors, setConductors] = useState<Conductor[]>([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");
  const [formData, setFormData] = useState<Conductor>({
    name: "",
    employeeId: "",
    assignedBus: "",
    pendingSalary: "",
    status: true,
    managerId: "",
  });

  // Fetch conductors
  useEffect(() => {
    const fetchConductors = async () => {
      setLoading(true);
      try {
        const res = await fetch("http://localhost:5000/conductors", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ managerId: user?.id }),
        });
        const data = await res.json();
        setConductors(Array.isArray(data) ? data : data.conductors || []);
      } catch (err) {
        console.error("Error fetching conductors:", err);
        setConductors([]);
      } finally {
        setLoading(false);
      }
    };
    if (user?.id) fetchConductors();
  }, [user]);

  // Add conductor handler
  const handleAddConductor = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/conductors/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error("Failed to add conductor");

      const newConductor = await res.json();
      setConductors((prev) => [...prev, newConductor]);
      setFormData({
        name: "",
        employeeId: "",
        assignedBus: "",
        pendingSalary: "",
        status: true,
        managerId: user?.id || "",
      });
      setShowModal(false);
    } catch (err) {
      console.error("Error adding conductor:", err);
    }
  };

  const filteredConductors = conductors.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.employeeId.toLowerCase().includes(search.toLowerCase()) ||
      c.assignedBus.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8 bg-gray-50 min-h-screen flex flex-col gap-8">
      {/* Header + Search */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <FiUser /> Conductors
        </h1>
        <input
          type="text"
          placeholder="Search Conductor / Employee / Bus..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-2 rounded-md border w-full sm:w-64 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Add Conductor Button */}
      <div className="flex justify-end">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-md bg-gradient-to-r from-purple-400 to-purple-600 text-white shadow-md hover:brightness-110 transition"
        >
          <FiPlus /> Add Conductor
        </motion.button>
      </div>

      {/* Conductor Table */}
      <div className="overflow-x-auto bg-white rounded-xl shadow-md">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gradient-to-r from-blue-200 to-blue-300 text-gray-700">
            <tr>
              <th className="p-4 rounded-tl-lg">Name</th>
              <th className="p-4">Employee ID</th>
              <th className="p-4">Assigned Bus</th>
              <th className="p-4">Pending Salary</th>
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
            ) : filteredConductors.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center p-6 text-gray-500">
                  No conductors found
                </td>
              </tr>
            ) : (
              filteredConductors.map((c, idx) => (
                <motion.tr
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className={`${
                    idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-gray-100`}
                >
                  <td className="p-4 font-mono">{c.name}</td>
                  <td className="p-4 font-mono">{c.employeeId}</td>
                  <td className="p-4 font-mono">{c.assignedBus}</td>
                  <td className="p-4 font-medium">₹ {c.pendingSalary}</td>
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-white text-sm ${
                        c.status ? "bg-green-500" : "bg-red-400"
                      }`}
                    >
                      {c.status ? "Working" : "Absent"}
                    </span>
                  </td>
                  <td className="p-4">
                    <Link
                      href={`/dashboard/conductor/${c.employeeId}`}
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

      {/* Add Conductor Modal */}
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
            <h2 className="text-xl font-bold mb-4">Add Conductor</h2>
            <form onSubmit={handleAddConductor} className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="border p-2 rounded-md focus:ring-2 focus:ring-purple-400"
                required
              />
              <input
                type="text"
                placeholder="Employee ID"
                value={formData.employeeId}
                onChange={(e) =>
                  setFormData({ ...formData, employeeId: e.target.value })
                }
                className="border p-2 rounded-md focus:ring-2 focus:ring-purple-400"
                required
              />
              <input
                type="text"
                placeholder="Assigned Bus"
                value={formData.assignedBus}
                onChange={(e) =>
                  setFormData({ ...formData, assignedBus: e.target.value })
                }
                className="border p-2 rounded-md focus:ring-2 focus:ring-purple-400"
              />
              <input
                type="number"
                placeholder="Pending Salary"
                value={formData.pendingSalary}
                onChange={(e) =>
                  setFormData({ ...formData, pendingSalary: e.target.value })
                }
                className="border p-2 rounded-md focus:ring-2 focus:ring-purple-400"
              />
              <select
                value={formData.status ? "working" : "absent"}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    status: e.target.value === "working",
                  })
                }
                className="border p-2 rounded-md focus:ring-2 focus:ring-purple-400"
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
                  className="bg-purple-500 px-4 py-2 text-white rounded-md hover:bg-purple-600 transition"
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
