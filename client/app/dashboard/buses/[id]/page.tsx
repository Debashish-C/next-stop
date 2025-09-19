"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiChevronDown, FiChevronUp, FiTruck, FiUser } from "react-icons/fi";

const bus23 = {
  number: "234022OD",
  company: "Mahindra",
  revenue: "40000",
  maintanance: "2300",
  status: true,
  images: ["/bus.jpeg", "/bus2.jpeg"],
  routes: ["Bhopal", "Ketrich", "Road43", "Nagpur"],
  driver: { name: "Ramesh Kumar", image: "/driver.png" },
  conductor: { name: "Suresh Sharma", image: "/driver.png" },
};

//fetch the specific bus details with id need to implement this
// useEffect(() => {}, []);

function Page() {
  const [detailRoutes, setDetailsRoutes] = useState(false);

  return (
    <div className="p-8 bg-gray-50 min-h-screen flex flex-col gap-8">
      {/* Header */}
      <h1 className="text-2xl font-bold flex items-center gap-2">
        <FiTruck /> BUS NUMBER:{" "}
        <span className="text-blue-600">{bus23.number}</span>
      </h1>

      {/* Image Gallery */}
      <div className="flex flex-wrap gap-4 justify-start">
        {bus23.images.map((src, idx) => (
          <motion.div
            key={idx}
            className="relative w-[400px] h-[250px] rounded-lg overflow-hidden shadow-lg"
            whileHover={{ scale: 1.03 }}
          >
            <Image src={src} alt={`Bus ${idx}`} fill className="object-cover" />
          </motion.div>
        ))}
      </div>

      {/* Revenue & Maintenance Cards */}
      <div className="flex flex-col md:flex-row gap-6">
        {/* Revenue Card */}
        <motion.div
          className="flex-1 p-6 bg-gradient-to-br from-green-100 to-green-200 rounded-xl shadow-lg flex flex-col gap-4"
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex justify-between items-center">
            <h2 className="font-semibold text-lg">Revenue</h2>
            <select className="border rounded-md p-1 bg-white">
              <option>Today</option>
              <option>Week</option>
              <option>Month</option>
              <option>Year</option>
            </select>
          </div>
          <h1 className="text-3xl font-bold text-green-600">
            ₹ {bus23.revenue}
          </h1>
          <div className="flex justify-between">
            <button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition">
              Receipt
            </button>
            <button className="bg-white border px-4 py-2 rounded-lg shadow hover:bg-green-50 transition">
              Add Revenue
            </button>
          </div>
        </motion.div>

        {/* Maintenance Card */}
        <motion.div
          className="flex-1 p-6 bg-gradient-to-br from-red-100 to-red-200 rounded-xl shadow-lg flex flex-col gap-4"
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex justify-between items-center">
            <h2 className="font-semibold text-lg">Maintenance</h2>
            <select className="border rounded-md p-1 bg-white">
              <option>Today</option>
              <option>Week</option>
              <option>Month</option>
              <option>Year</option>
            </select>
          </div>
          <h1 className="text-3xl font-bold text-red-600">
            ₹ {bus23.maintanance}
          </h1>
          <div className="flex justify-between">
            <button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition">
              Receipt
            </button>
            <button className="bg-white border px-4 py-2 rounded-lg shadow hover:bg-red-50 transition">
              Add Maintenance
            </button>
          </div>
        </motion.div>
      </div>

      {/* Routes Section */}
      <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col gap-4 max-w-3xl">
        <div className="flex justify-between items-center">
          <h2 className="font-semibold text-xl">Routes</h2>
          <button
            onClick={() => setDetailsRoutes((p) => !p)}
            className="flex items-center gap-2 px-3 py-1 border rounded-md hover:bg-gray-100 transition"
          >
            {detailRoutes ? (
              <>
                Hide Details <FiChevronUp />
              </>
            ) : (
              <>
                Show Details <FiChevronDown />
              </>
            )}
          </button>
        </div>
        <div className="flex justify-between p-3 bg-gray-100 rounded-md">
          <span>Source: {bus23.routes[0]}</span>
          <span>Destination: {bus23.routes[bus23.routes.length - 1]}</span>
        </div>
        {detailRoutes && (
          <div className="flex flex-col gap-2 mt-2">
            {bus23.routes.map((route, idx) => (
              <motion.div
                key={idx}
                className="p-2 border rounded-md bg-gray-50 flex justify-between items-center"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <span>Station: {route}</span>
                {/* Future: Approax Time */}
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Driver & Conductor Cards */}
      <div className="flex flex-col md:flex-row gap-6">
        {/* Driver */}
        <motion.div
          className="flex-1 p-4 bg-blue-50 rounded-xl shadow-lg flex flex-col items-center gap-2"
          whileHover={{ scale: 1.02 }}
        >
          <div className="w-24 h-24 relative rounded-full overflow-hidden bg-gray-100 shadow-md">
            <Image
              src={bus23.driver.image}
              alt="Driver"
              fill
              className="object-cover"
            />
          </div>
          <h3 className="font-semibold">{bus23.driver.name}</h3>
          <span className="text-gray-500 flex items-center gap-1">
            <FiUser /> Driver
          </span>
        </motion.div>

        {/* Conductor */}
        <motion.div
          className="flex-1 p-4 bg-yellow-50 rounded-xl shadow-lg flex flex-col items-center gap-2"
          whileHover={{ scale: 1.02 }}
        >
          <div className="w-24 h-24 relative rounded-full overflow-hidden bg-gray-100 shadow-md">
            <Image
              src={bus23.conductor.image}
              alt="Conductor"
              fill
              className="object-cover"
            />
          </div>
          <h3 className="font-semibold">{bus23.conductor.name}</h3>
          <span className="text-gray-500 flex items-center gap-1">
            <FiUser /> Conductor
          </span>
        </motion.div>
      </div>
    </div>
  );
}

export default Page;
