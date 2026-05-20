import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { authcontext } from "../provider/authprovider";
import Loading from "./loading";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

// Modal Component
const CaseModal = ({ caseData, onClose }) => {
  if (!caseData) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <motion.div
        className="bg-gray-900 text-[#c8b79a] p-8 rounded-xl max-w-3xl w-full"
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
      >
        <h2 className="text-2xl font-bold mb-4">{caseData.victim_name}</h2>
        <p className="mb-4">
          <span className="font-semibold">Overview: </span>
          {caseData.overview}
        </p>
        <p className="mb-4">
          <span className="font-semibold">Case Story: </span>
          {caseData.case_story}
        </p>
        {caseData.relatives?.length > 0 && (
          <p className="mb-4">
            <span className="font-semibold">Relatives: </span>
            {caseData.relatives.join(", ")}
          </p>
        )}
        <div className="text-right">
          <button
            className="px-4 py-2 bg-[#c8b79a] text-gray-900 rounded-lg hover:bg-[#e0d2b8] transition"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const Case_files = () => {
  const { role } = useContext(authcontext);
  const navigate = useNavigate();
  const [cases, setCases] = useState([]);
  const [loadingCases, setLoadingCases] = useState(true);
  const [selectedCase, setSelectedCase] = useState(null);

  
  useEffect(() => {
    if (role === null || role !== "investigator") {
      navigate("/");
    }
  }, [role, navigate]);

  // Fetch cases
  useEffect(() => {
    const fetchCases = async () => {
      try {
        const res = await axios.get("https://crime-server-ten.vercel.app/data");
        const unsolved = res.data.filter(
          (c) => c.solved_status.toLowerCase() === "no"
        );
        setCases(unsolved);
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingCases(false);
      }
    };
    fetchCases();
  }, []);


  if (role === undefined) return <Loading />;

  if (role !== "investigator") return null;

  if (loadingCases)
    return <div className="text-[#c8b79a] text-center mt-12">Loading cases...</div>;

  if (cases.length === 0)
    return (
      <div className="text-[#c8b79a] text-center mt-12">
        No pending cases!
      </div>
    );

  return (
    <div className="w-[90%] max-w-6xl mx-auto my-12">
      <h1 className="text-4xl font-bold text-[#c8b79a] mb-10 text-center">
        Pending Cases
      </h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {cases.map((c, idx) => (
          <motion.div
            key={c._id}
            className="relative bg-gray-800 p-6 rounded-xl shadow-lg cursor-pointer hover:scale-105 transition-transform overflow-hidden"
            onClick={() => setSelectedCase(c)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#c8b79a] via-[#e0d2b8] to-[#c8b79a]" />
            <h2 className="text-xl font-bold mb-2">{c.victim_name}</h2>
            <p className="text-gray-300 line-clamp-4">{c.overview}</p>
            <div className="mt-4 text-sm text-gray-400">Click to view details</div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedCase && (
          <CaseModal
            caseData={selectedCase}
            onClose={() => setSelectedCase(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Case_files;
