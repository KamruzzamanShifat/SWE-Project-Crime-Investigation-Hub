import { Link } from "react-router-dom";

const Apply_to_be_investigator = () => {
  return (
    <div className="w-[90%] mx-auto my-10 p-8 rounded-2xl bg-gradient-to-br from-gray-900 via-gray-800 to-black shadow-xl border border-[#c8b79a]/40 text-center">
      <h1 className="text-2xl font-bold text-[#c8b79a] mb-4 uppercase tracking-wide">
        Apply to be an Investigator
      </h1>
      <p className="text-gray-300 mb-6">
        Step into the shadows and take on real mysteries.  
        Submit your application to join our team of investigators.
      </p>
      <Link to="/application">
        <button
          className="px-6 py-3 rounded-md border border-[#c8b79a] text-[#c8b79a] 
                     font-semibold uppercase tracking-wide bg-transparent 
                     hover:bg-[#c8b79a] hover:text-black transition-all duration-300 
                     shadow-md"
        >
          Apply Now
        </button>
      </Link>
    </div>
  );
};

export default Apply_to_be_investigator;
