import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

const CaseTable = () => {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCase, setSelectedCase] = useState(null);

  useEffect(() => {
    const fetchCases = async () => {
      try {
        const res = await axios.get("https://crime-server-ten.vercel.app/data");
        setCases(res.data);
      } catch (err) {
        console.error("Error fetching cases:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCases();
  }, []);

  const renderStatus = (status) => {
    if (status.toLowerCase() === "yes" || status.toLowerCase() === "solved") {
      return <span className="text-green-400 font-bold">✅ Solved</span>;
    } else {
      return <span className="text-red-400 font-bold animate-pulse">🚨 Unsolved</span>;
    }
  };

  if (loading) return <div className="text-[#c8b79a] text-center mt-12">Loading...</div>;
  if (!cases.length) return <div className="text-[#c8b79a] text-center mt-12">No cases found!</div>;

  return (
    <div className="w-[90%] mx-auto my-12">
      <h1 className="text-4xl font-bold text-[#c8b79a] mb-8 text-center">All Cases</h1>

      <div className="overflow-x-auto rounded-xl shadow-lg border border-[#c8b79a]/30">
        <table className="min-w-full bg-gray-900 text-[#c8b79a]">
          <thead>
            <tr className="border-b border-[#c8b79a]/40">
              <th className="px-6 py-3 text-left">Victim Name</th>
              <th className="px-6 py-3 text-left">Overview</th>
              <th className="px-6 py-3 text-left">Assigned Detective</th>
              <th className="px-6 py-3 text-left">Solved Status</th>
            </tr>
          </thead>
          <tbody>
            {cases.map((c) => (
              <motion.tr
                key={c._id}
                className="border-b border-[#c8b79a]/20 cursor-pointer hover:bg-gray-800/70 transition"
                onClick={() => setSelectedCase(c)}
                whileHover={{ scale: 1.01 }}
              >
                <td className="px-6 py-4">{c.victim_name}</td>
                <td className="px-6 py-4 line-clamp-2">{c.overview}</td>
                <td className="px-6 py-4">{c.assigned_detective || "-"}</td>
                <td className="px-6 py-4">{renderStatus(c.solved_status)}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      
      <AnimatePresence>
        {selectedCase && (
          <div
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
            onClick={() => setSelectedCase(null)}
          >
            <motion.div
              className="bg-gray-900 text-[#c8b79a] p-6 rounded-2xl w-[500px] max-w-[90%] shadow-lg relative"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <button
                className="absolute top-2 right-2 text-gray-400 hover:text-white"
                onClick={() => setSelectedCase(null)}
              >
                ✖
              </button>
              <h2 className="text-2xl font-bold mb-4">{selectedCase.victim_name}</h2>
              <p className="text-gray-300 mb-2">
                <strong>Overview:</strong> {selectedCase.overview}
              </p>
              <p className="text-gray-300 mb-2">
                <strong>Case Story:</strong> {selectedCase.case_story}
              </p>
              {selectedCase.relatives?.length > 0 && (
                <p className="text-gray-400 mb-2">
                  <strong>Relatives:</strong> {selectedCase.relatives.join(", ")}
                </p>
              )}
              <p className="text-gray-400 mb-2">
                <strong>Assigned Detective:</strong> {selectedCase.assigned_detective || "-"}
              </p>
              <p>
                <strong>Status:</strong>{" "}
                {selectedCase.solved_status.toLowerCase() === "yes"
                  ? "✅ Solved"
                  : "🚨 Unsolved"}
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CaseTable;
