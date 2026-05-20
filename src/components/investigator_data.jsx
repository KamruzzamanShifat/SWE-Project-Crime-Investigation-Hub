import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Investigator_data = () => {
    const [detectives, setDetectives] = useState([]);

    useEffect(() => {
        axios.get('https://crime-server-ten.vercel.app/investigator_data')
            .then(response => {
                setDetectives(response.data);
            })
            .catch(error => {
                console.error("Error fetching detectives:", error);
            });
    }, []);

    return (
        <div className="w-[90%] mx-auto mt-10">
            <h2 className="text-2xl font-bold mb-6">Investigator Profiles</h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {detectives.map((detective, index) => (
                    <div key={index} className="bg-white shadow-lg rounded-xl p-4">
                        <img 
                            src={detective.profile_picture_url} 
                            alt={detective.name}
                            className="rounded-xl h-80 w-full object-cover mb-4"
                        />
                        <h3 className="text-xl font-bold">{detective.name}</h3>
                        <p className="text-sm text-gray-700"><strong>Badge:</strong> {detective.badge_number}</p>
                        <p className="text-sm"><strong>Rank:</strong> {detective.rank}</p>
                        <p className="text-sm"><strong>Department:</strong> {detective.department}</p>
                        <p className="text-sm"><strong>Experience:</strong> {detective.years_of_experience} years</p>
                        <p className="text-sm"><strong>Age:</strong> {detective.age}, <strong>Gender:</strong> {detective.gender}</p>
                        <p className="text-sm"><strong>Status:</strong> {detective.availability_status}</p>

                        <div className="mt-2">
                            <p className="font-semibold">Skills:</p>
                            <ul className="list-disc list-inside text-sm text-gray-700">
                                {detective.skills.map((skill, i) => (
                                    <li key={i}>{skill}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="mt-4">
                            <p className="text-sm"><strong>Email:</strong> {detective.contact.email}</p>
                            <p className="text-sm"><strong>Phone:</strong> {detective.contact.phone}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Investigator_data;
