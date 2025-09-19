"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const driver = {
  name: "Anshu Bhable",
  adhar_no: "2300 4200 2020",
  address: "Near Hostel 9, Manit Bhopal, pin - 430600",
  licence_id: "1202192",
  phone_no: "+918292018292",
  current_bus_no: "23300DL",
};

const salaryPaid = [
  { Date: "21-01-2025", Paid: 5000 },
  { Date: "21-02-2025", Paid: 5000 },
  { Date: "21-03-2025", Paid: 5000 },
  { Date: "21-04-2025", Paid: 5000 },
  { Date: "21-05-2025", Paid: 5000 },
];

export default function DriverPage() {
  const totalSalary = salaryPaid.reduce((acc, cur) => acc + cur.Paid, 0);

  return (
    <div className="p-8 flex flex-col gap-8 bg-gray-50 min-h-screen">
      {/* Profile Section */}
      <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
        <motion.div
          className="border p-4 rounded-xl border-gray-200 bg-white shadow-md hover:shadow-lg transition"
          whileHover={{ scale: 1.05 }}
        >
          <Image
            src="/driver.png"
            alt="driver image"
            width={300}
            height={400}
            className="rounded-lg"
          />
        </motion.div>

        <div className="border p-6 bg-white gap-3 flex flex-col min-w-[320px] rounded-xl shadow-md">
          <h1 className="text-xl font-semibold text-gray-700">Driver Info</h1>
          <div className="flex flex-col gap-1 font-mono text-gray-600">
            <span>Name: {driver.name}</span>
            <span>Adhar Number: {driver.adhar_no}</span>
            <span>Address: {driver.address}</span>
            <span>Licence ID: {driver.licence_id}</span>
            <span>Phone Number: {driver.phone_no}</span>
            <span className="flex items-center gap-2">
              Current Bus:{" "}
              <span className="bg-blue-500 text-white px-2 py-1 rounded-full text-sm">
                {driver.current_bus_no}
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Salary Table */}
      <div className="max-w-5xl w-full mx-auto">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          Salary Payments
        </h2>
        <div className="border rounded-xl overflow-hidden shadow-sm">
          <div className="flex justify-between bg-gray-100 px-6 py-3 font-semibold text-gray-700">
            <span>Date</span>
            <span>Paid Amount</span>
          </div>
          <div className="flex flex-col">
            {salaryPaid.map((item, idx) => (
              <div
                key={idx}
                className={`flex justify-between px-6 py-3 ${
                  idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                } hover:bg-blue-50 transition`}
              >
                <span className="font-mono">{item.Date}</span>
                <span className="font-medium text-gray-700">₹ {item.Paid}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between px-6 py-3 bg-gray-100 font-semibold text-gray-800">
            <span>Total</span>
            <span>₹ {totalSalary}</span>
          </div>
        </div>

        {/* Download Button */}
        <div className="flex justify-end mt-4">
          <button className="px-4 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition">
            Download Salary Report
          </button>
        </div>
      </div>
    </div>
  );
}
