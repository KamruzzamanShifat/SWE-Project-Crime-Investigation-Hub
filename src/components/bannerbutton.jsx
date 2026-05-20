import { motion } from "framer-motion";
import { useContext } from "react";
import { authcontext } from "../provider/authprovider";
import { Link } from "react-router";

export default function InvestigationButton() {
  const { role } = useContext(authcontext);
  console.log("current role in homepage", role);

  let buttonLabel = "Hire Investigator";
  let buttonpath ="/hire"
  if (role === "investigator") {
    buttonLabel = "Start Investigation";
    buttonpath = "case_files"
  } else if (role === "admin") {
    buttonLabel = "Dashboard";
    buttonpath = "dashboard"
  }

  return (
   <Link to={buttonpath}><motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="w-72 px-8 py-3 rounded-md border border-[#c8b79a] text-[#c8b79a] 
                 font-bold tracking-widest uppercase bg-transparent 
                 hover:bg-[#c8b79a] hover:text-black 
                 transition-all duration-300 shadow-lg text-center"
    >
      {buttonLabel}
    </motion.button></Link> 
  );
}
