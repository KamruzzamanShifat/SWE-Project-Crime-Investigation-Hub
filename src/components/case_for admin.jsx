import axios from 'axios';
import React, { useEffect, useState } from 'react';

const Case_for_admin = () => {
    const [cases, setCases] = useState([]);
    const [selectedCase, setSelectedCase] = useState(null);

    useEffect(() => {
        axios.get('https://crime-server-ten.vercel.app/data')
            .then(response => {
                setCases(response.data);
            })
            .catch(error => {
                console.error("Error fetching data:", error);
            });
    }, []);

    const openModal = (caseItem) => {
        setSelectedCase(caseItem);
        document.getElementById("case-modal").showModal();
    };

    return (
        <div className="w-[90%] mx-auto mt-10">
            <h2 className="text-2xl font-bold mb-6">Cases for Admin Review</h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cases.map((item, index) => (
                    <div key={index} className="bg-white shadow-lg rounded-xl p-4">
                        <h3 className="text-xl font-semibold">{item.victim_name}</h3>
                        <p className="text-sm text-gray-700"><strong>Overview:</strong> {item.overview}</p>
                        <p className="text-sm mt-1"><strong>Status:</strong> {item.solved_status}</p>
                        <button 
                            onClick={() => openModal(item)} 
                            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                        >
                            Details
                        </button>
                    </div>
                ))}
            </div>

            
            <dialog id="case-modal" className="modal">
                <div className="modal-box justify-center items-center overflow-y-scroll max-h-[80vh]">
                    {selectedCase && (
                        <>
                            <h3 className="text-lg font-bold text-left mb-2">{selectedCase.victim_name}</h3>

                            <div className="flex flex-col lg:flex-row justify-between items-start gap-6 mb-4">
                                <div className="text-left space-y-2">
                                    <p><strong>Assigned Detective:</strong> {selectedCase.assigned_detective}</p>
                                    <p><strong>Solved:</strong> {selectedCase.solved_status}</p>
                                    <p><strong>Relatives:</strong> {selectedCase.relatives.join(', ')}</p>
                                </div>

                                <div className="text-left space-y-2">
                                    <p><strong>Case ID:</strong> {selectedCase._id}</p>
                                    <p><strong>Overview:</strong> {selectedCase.overview}</p>
                                </div>
                            </div>

                            <hr className="my-4 border-gray-300" />

                            <p className="text-left font-bold text-xl mb-2">Full Case Story</p>
                            <p className="text-left mb-2">{selectedCase.case_story}</p>

                            <div className="modal-action flex gap-4">
                                <form method="dialog">
                                    <button className="btn bg-gray-200 text-black w-32">Close</button>
                                </form>
                                <button
    disabled={selectedCase.solved_status.toLowerCase() == 'yes'}
    className={`px-4 py-2 rounded text-white ${
        selectedCase.solved_status.toLowerCase() == 'yes'
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-blue-500 hover:bg-blue-600'
    }`}
>
    Assign Detective
</button>

                            </div>
                        </>
                    )}
                </div>
            </dialog>
        </div>
    );
};

export default Case_for_admin;
