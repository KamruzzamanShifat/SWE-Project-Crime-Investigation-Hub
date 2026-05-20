import { useState } from "react";
import { Link } from "react-router";

const BottomRightMenu2 = () => {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen(!open);
const menuItems = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Case Files", path: "/case_files" },
  { label: "Archive", path: "/archive" },
];
  return (
    <div className="fixed bottom-6 right-6 flex flex-col items-end">
      
      <div
        className={`flex flex-col mb-3 space-y-3 transition-all duration-500 ${
          open
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-6 scale-90 pointer-events-none"
        }`}
      >
        {menuItems.map((item, idx) => (
  <span
    key={item.label}
    style={{ transitionDelay: `${idx * 100}ms` }}
    className={`text-[#c8b79a] text-lg cursor-pointer transition-transform ${
      open ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
    } hover:scale-110 hover:text-[#e0d2b8]`}
  >
    <Link to={item.path}>{item.label}</Link>
  </span>
))}
      </div>

      
      <button
        onClick={toggleMenu}
        className="relative flex items-center justify-center w-10 h-10 focus:outline-none"
      >
        <div className="relative w-6 h-6">
          
          <span
            className={`absolute block h-0.5 bg-[#c8b79a] rounded transition-all duration-300 ${
              open ? "rotate-45 top-3 w-6" : "top-1 w-6"
            }`}
          />
          
          <span
            className={`absolute block h-0.5 bg-[#c8b79a] rounded transition-all duration-300 ${
              open ? "opacity-0" : "top-3 w-4"
            }`}
          />
          
          <span
            className={`absolute block h-0.5 bg-[#c8b79a] rounded transition-all duration-300 ${
              open ? "-rotate-45 top-3 w-6" : "top-5 w-3"
            }`}
          />
        </div>
      </button>
    </div>
  );
};

export default BottomRightMenu2;
