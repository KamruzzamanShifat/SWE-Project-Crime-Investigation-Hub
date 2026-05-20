import { useState } from "react";
import { FiMenu } from "react-icons/fi"; 

const BottomRightMenu3 = () => {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen(!open);

  return (
    <div className="fixed bottom-6 right-6 flex flex-col items-end">
      
      {open && (
        <div className="flex flex-col mb-2 space-y-2">
          <button className="bg-gray-800 text-[#c8b79a] px-5 py-3 rounded-lg border border-[#c8b79a]/30 shadow-lg hover:bg-gray-700 transition">
            Home
          </button>
          <button className="bg-gray-800 text-[#c8b79a] px-5 py-3 rounded-lg border border-[#c8b79a]/30 shadow-lg hover:bg-gray-700 transition">
            Case Stories
          </button>
          <button className="bg-gray-800 text-[#c8b79a] px-5 py-3 rounded-lg border border-[#c8b79a]/30 shadow-lg hover:bg-gray-700 transition">
            Contact
          </button>
        </div>
      )}

      
      <button
        onClick={toggleMenu}
        className="bg-gray-800 text-[#c8b79a] p-4 rounded-full border border-[#c8b79a]/30 shadow-lg hover:bg-gray-700 transition"
      >
        <FiMenu size={24} />
      </button>
    </div>
  );
};

export default BottomRightMenu3;
