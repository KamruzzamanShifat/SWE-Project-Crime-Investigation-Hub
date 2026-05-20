import { useContext, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import { authcontext } from "../provider/authprovider";

const SubmitCaseForm = () => {
    

  const [overview, setOverview] = useState("");
  const [caseStory, setCaseStory] = useState("");
  const [victimName, setVictimName] = useState("");
  const [relatives, setRelatives] = useState([""]);
  const [loading, setLoading] = useState(false);
  const { role } = useContext(authcontext);
  const navigate = useNavigate();
  if (role == null) navigate('/');

  if (role !== "user") {
    navigate("/");
    return null;
  }


  const handleRelativeChange = (index, value) => {
    const updated = [...relatives];
    updated[index] = value;
    setRelatives(updated);
  };

  const addRelative = () => setRelatives([...relatives, ""]);
  const removeRelative = (index) =>
    setRelatives(relatives.filter((_, i) => i !== index));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      overview,
      case_story: caseStory,
      victim_name: victimName,
      relatives: relatives.filter((r) => r.trim() !== ""),
      assigned_detective: "",
      solved_status: "no",
    };

    try {
      const res = await axios.post("https://crime-server-ten.vercel.app/data", payload);
      toast.success("Case submitted successfully!");
      
      
      setOverview("");
      setCaseStory("");
      setVictimName("");
      setRelatives([""]);

      
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
      console.error(err);
      toast.error("Failed to submit case. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-[90%] max-w-3xl mx-auto my-12 p-10 rounded-xl bg-gray-900 text-[#c8b79a] border border-[#c8b79a]/40">
      <Toaster position="top-right" />
      <h1 className="text-3xl font-bold mb-8 text-center">Submit New Case</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        
        <div>
          <label className="block mb-2 font-semibold">Victim Name</label>
          <input
            type="text"
            value={victimName}
            onChange={(e) => setVictimName(e.target.value)}
            required
            className="w-full p-3 rounded-lg bg-gray-800 border border-[#c8b79a]/30 text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#c8b79a]"
          />
        </div>

        
        <div>
          <label className="block mb-2 font-semibold">Overview</label>
          <textarea
            value={overview}
            onChange={(e) => setOverview(e.target.value)}
            required
            rows={3}
            className="w-full p-3 rounded-lg bg-gray-800 border border-[#c8b79a]/30 text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#c8b79a]"
          />
        </div>

        
        <div>
          <label className="block mb-2 font-semibold">Case Story</label>
          <textarea
            value={caseStory}
            onChange={(e) => setCaseStory(e.target.value)}
            required
            rows={5}
            className="w-full p-3 rounded-lg bg-gray-800 border border-[#c8b79a]/30 text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#c8b79a]"
          />
        </div>

        
        <div>
          <label className="block mb-2 font-semibold">Relatives</label>
          {relatives.map((rel, idx) => (
            <div key={idx} className="flex items-center mb-2 space-x-2">
              <input
                type="text"
                value={rel}
                onChange={(e) => handleRelativeChange(idx, e.target.value)}
                className="flex-1 p-2 rounded-lg bg-gray-800 border border-[#c8b79a]/30 text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#c8b79a]"
              />
              {relatives.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeRelative(idx)}
                  className="text-red-500 hover:text-red-400"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={addRelative}
            className="mt-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-[#c8b79a]/30 rounded-lg"
          >
            Add Relative
          </button>
        </div>

        
        <div className="text-center">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 rounded-lg bg-[#c8b79a] text-gray-900 font-semibold hover:bg-[#e0d2b8] transition"
          >
            {loading ? "Submitting..." : "Submit Case"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SubmitCaseForm;
