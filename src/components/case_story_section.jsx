import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from "framer-motion";
import { Link } from 'react-router';

const Case_story_section = () => {
    const [story, setStory] = useState([]);
    const [selectedCase, setSelectedCase] = useState(null);

    useEffect(() => {
        axios.get('https://crime-server-ten.vercel.app/data')
            .then(response => setStory(response.data))
            .catch(error => console.error("Error fetching data:", error));
    }, []);

    const renderStatus = (status) => {
        if (status === "yes") {
            return <span className="text-green-400 font-bold">✅ Solved</span>;
        } else if (status === "in-progress") {
            return <span className="text-yellow-400 font-bold animate-pulse">⏳ In Progress</span>;
        } else {
            return <span className="text-red-400 font-bold animate-pulse">🚨 Unsolved</span>;
        }
    };

    return (
        <div className="w-[90%] mx-auto mt-10 mb-16 flex flex-col lg:flex-row gap-10 bg-gray-800 h-[400px]">
            
            <div className="relative flex-1 flex justify-center items-center">
                {story.slice(0, 2).map((item, index) => (
                    <motion.div
                        key={index}
                        onClick={() => setSelectedCase(item)}
                        whileHover={{ y: -10, scale: 1.03 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        style={{ zIndex: index }}
                        className="absolute w-[340px] h-[290px] bg-gradient-to-br from-gray-900/80 to-gray-800/60 
                                   backdrop-blur-md rounded-2xl border border-purple-500/30 shadow-lg shadow-purple-900/40 
                                   p-4 cursor-pointer"
                        initial={{ rotate: (index % 2 === 0 ? -3 : 3), y: index * 10 }}
                    >
                        <h3 className="text-lg font-semibold text-purple-300 mb-2">{item.victim_name}</h3>
                        <p className="text-gray-300 text-sm line-clamp-3">
                            <strong>Overview:</strong> {item.overview}
                        </p>
                        <p className="text-gray-400 text-sm mt-2">
                            <strong>Detective:</strong> {item.assigned_detective}
                        </p>
                        <div className="mt-2">{renderStatus(item.solved_status)}</div>
                    </motion.div>
                ))}
            </div>

            
            <div className="flex-1 text-center lg:text-left flex flex-col justify-center px-6">
                <h2 className="text-3xl font-extrabold text-white mb-4">Case Stories</h2>
                <p className="text-gray-300 text-lg leading-relaxed">
                    A single clue left behind… a whisper in the dark… the question is, can you see what everyone else has missed?
                </p>
                <Link
  to='allcases'
  className="text-purple-400 mt-4 italic transition-transform transition-colors duration-200 hover:text-purple-200 hover:scale-115"
>
  Each story brings you closer to solving the mystery…
</Link>

            </div>

            
            {selectedCase && (
                <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50">
                    <div className="bg-gray-900 text-white p-6 rounded-2xl w-[400px] shadow-xl relative">
                        <button 
                            className="absolute top-2 right-2 text-gray-400 hover:text-white"
                            onClick={() => setSelectedCase(null)}
                        >
                            ✖
                        </button>
                        <h3 className="text-2xl font-bold mb-3">{selectedCase.victim_name}</h3>
                        <p className="text-gray-300 mb-2"><strong>Overview:</strong> {selectedCase.overview}</p>
                        <p className="text-gray-400 mb-2"><strong>Detective:</strong> {selectedCase.assigned_detective}</p>
                        <div>{renderStatus(selectedCase.solved_status)}</div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Case_story_section;
