import axios from 'axios';
import React, { useContext, useState } from 'react';
import { Navigate, useNavigate } from 'react-router';
import { authcontext } from '../provider/authprovider';
import { motion } from "framer-motion";
import { toast } from 'react-hot-toast';

const Application_page = () => {
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    fatherName: '',
    motherName: '',
    address: '',
    contact: '',
    email: '',
    dob: '',
    reason: '',
    resume: null,
  });

  const { role } = useContext(authcontext);
  const navigate = useNavigate();

  if (role == null) {
    navigate('/login');
    return null;
  }

  if (role !== "user") {
    navigate("/");
    return null;
  }

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'file' ? files[0] : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = new FormData();
    for (let key in formData) {
      data.append(key, formData[key]);
    }

    axios.post("https://crime-server-ten.vercel.app/new_applicants", data)
      .then(response => {
        toast.success("Application submitted successfully!");
        navigate('/');
      })
      .catch(error => {
        toast.error("Submission failed, try again.");
        console.error('Submission error:', error);
      });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-[90%] max-w-2xl mx-auto mt-10 bg-gray-900 text-white p-10 rounded-3xl shadow-2xl border border-[#c8b79a]/20"
    >
      <h2 className="text-3xl font-bold mb-6 text-[#c8b79a] text-center tracking-wide">
        Investigator Application Form
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        <div className="grid grid-cols-2 gap-6">
          {["name", "surname", "fatherName", "motherName"].map((field) => (
            <input
              key={field}
              type="text"
              name={field}
              onChange={handleChange}
              placeholder={field
                .replace(/([A-Z])/g, ' $1')
                .replace(/^./, str => str.toUpperCase())}
              className="input-theme px-4 py-3" 
              required
            />
          ))}
        </div>

        
        <input
          type="text"
          name="address"
          onChange={handleChange}
          placeholder="Full Address"
          className="input-theme w-full px-4 py-3" 
          required
        />
        <input
          type="tel"
          name="contact"
          onChange={handleChange}
          placeholder="Contact Number"
          className="input-theme w-full px-4 py-3" 
          required
        />
        <input
          type="email"
          name="email"
          onChange={handleChange}
          placeholder="Email Address"
          className="input-theme w-full px-4 py-3"
          required
        />
        <input
          type="date"
          name="dob"
          onChange={handleChange}
          className="input-theme w-full px-4 py-3"
          required
        />

        <textarea
          name="reason"
          onChange={handleChange}
          placeholder="Why do you want to be an investigator?"
          className="input-theme w-full h-36 resize-none px-4 py-3"
          required
        />

        <input
          type="file"
          name="resume"
          onChange={handleChange}
          className="w-full border border-[#c8b79a]/40 p-4 rounded-xl bg-gray-800 text-[#c8b79a] cursor-pointer hover:border-[#c8b79a] transition px-4 py-3" // Added padding here
          required
        />

        <button
          type="submit"
          className="w-full bg-[#c8b79a] text-gray-900 py-4 rounded-2xl font-semibold hover:bg-[#e0d2b8] transition-all shadow-lg px-4" // Added padding here
        >
          Submit Application
        </button>
      </form>
    </motion.div>
  );
};

export default Application_page;