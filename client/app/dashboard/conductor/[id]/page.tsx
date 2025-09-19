"use client";

import React from "react";
import Image from "next/image";

const driver = {
  name: "Ashok Hace",
  adhar_no: "1200 2100 2020",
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

  const downloadReport = () => {
    const csvContent = [
      ["Date", "Paid Amount"],
      ...salaryPaid.map((item) => [item.Date, item.Paid]),
    ]
      .map((e) => e.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${driver.name}_salary_report.csv`;
    link.click();
  };

  return (
    <div className="p-8 flex flex-col gap-10 bg-gray-50 min-h-screen">
      {/* Driver Profile */}
      <div className="flex flex-col md:flex-row gap-8 justify-center items-start">
        <div className="border rounded-xl border-gray-200 bg-white shadow-md hover:shadow-lg transition w-full md:w-auto">
          <Image
            src="/driver.png"
            alt="driver"
            width={300}
            height={400}
            className="rounded-xl"
          />
        </div>

        <div className="border rounded-xl shadow-md p-6 bg-white flex flex-col gap-4 w-full md:w-[400px]">
          <h1 className="text-2xl font-semibold text-gray-700">Driver Info</h1>
          <div className="flex flex-col gap-2 text-gray-600 font-mono">
            <span>Name: {driver.name}</span>
            <span>Adhar Number: {driver.adhar_no}</span>
            <span>Address: {driver.address}</span>
            <span>Licence ID: {driver.licence_id}</span>
            <span>
              Phone:{" "}
              <a
                href={`tel:${driver.phone_no}`}
                className="text-blue-500 hover:underline"
              >
                {driver.phone_no}
              </a>
            </span>
            <span className="flex items-center gap-2">
              Current Bus:{" "}
              <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                {driver.current_bus_no}
              </span>
            </span>
          </div>

          <div className="flex gap-2 mt-4">
            <button className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition">
              Edit Info
            </button>
            <button
              onClick={downloadReport}
              className="px-4 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition"
            >
              Download Salary Report
            </button>
          </div>
        </div>
      </div>

      {/* Salary Table */}
      <div className="max-w-5xl w-full mx-auto">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          Salary Payments
        </h2>
        <div className="border rounded-xl overflow-hidden shadow-md">
          <div className="flex justify-between px-6 py-3 bg-gray-100 font-semibold text-gray-700">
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
      </div>
    </div>
  );
}
