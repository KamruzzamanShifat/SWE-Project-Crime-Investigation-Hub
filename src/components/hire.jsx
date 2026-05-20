import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { authcontext } from "../provider/authprovider";
import { useNavigate } from "react-router";
import Loading from "./loading";

const Hire = () => {
  const [investigators, setInvestigators] = useState([]);
  const [selectedInvestigator, setSelectedInvestigator] = useState(null);
  
  useEffect(() => {
    axios
      .get("https://crime-server-ten.vercel.app/investigator_data")
      .then((res) => setInvestigators(res.data))
      .catch((err) => console.error("Error fetching investigators:", err));
  }, []);
  const { role } = useContext(authcontext);
  const navigate = useNavigate();
  if (role == null) {navigate('/login');return null;}

  
  if (role !== "user") {
    navigate("/");
    return null;
  }


  return (
    <div className="w-[90%] mx-auto my-12">
      <h1 className="text-4xl font-bold text-[#c8b79a] mb-8 uppercase tracking-wide text-center">
        Hire an Investigator
      </h1>

      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {investigators.map((inv, idx) => (
          <motion.div
            key={inv.id}
            className="bg-gray-900 rounded-2xl p-6 shadow-lg border border-[#c8b79a]/30 cursor-pointer hover:scale-105 transition"
            onClick={() => setSelectedInvestigator(inv)}
            whileHover={{ y: -5 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1, type: "spring", stiffness: 120 }}
          >
            <img
              src={inv.profile_picture_url}
              alt={inv.name}
              className="w-32 h-32 rounded-full mx-auto mb-4 border-2 border-[#c8b79a]/50"
            />
            <h2 className="text-xl font-bold text-[#c8b79a] text-center">
              {inv.name}
            </h2>
            <p className="text-gray-300 text-center mt-2">{inv.rank}</p>
            <p className="text-gray-400 text-center mt-1">
              Department: {inv.department}
            </p>
          </motion.div>
        ))}
      </div>

      
      {selectedInvestigator && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50">
          <div className="bg-gray-900 text-white p-6 rounded-2xl w-[400px] shadow-xl relative">
            <button
              className="absolute top-2 right-2 text-gray-400 hover:text-white"
              onClick={() => setSelectedInvestigator(null)}
            >
              ✖
            </button>
            <img
              src={selectedInvestigator.profile_picture_url}
              alt={selectedInvestigator.name}
              className="w-32 h-32 rounded-full mx-auto mb-4 border-2 border-[#c8b79a]/50"
            />
            <h2 className="text-2xl font-bold text-[#c8b79a] text-center">
              {selectedInvestigator.name}
            </h2>
            <p className="text-gray-300 mt-2">
              <strong>Rank:</strong> {selectedInvestigator.rank}
            </p>
            <p className="text-gray-300 mt-1">
              <strong>Department:</strong> {selectedInvestigator.department}
            </p>
            <p className="text-gray-300 mt-1">
              <strong>Experience:</strong> {selectedInvestigator.years_of_experience}{" "}
              years
            </p>
            <p className="text-gray-300 mt-1">
              <strong>Skills:</strong> {selectedInvestigator.skills.join(", ")}
            </p>
            <p className="text-gray-300 mt-1">
              <strong>Availability:</strong> {selectedInvestigator.availability_status}
            </p>
            <p className="text-gray-300 mt-1">
              <strong>Contact:</strong> {selectedInvestigator.contact.email},{" "}
              {selectedInvestigator.contact.phone}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Hire;
