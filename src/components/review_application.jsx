import axios from 'axios';
import React, { useEffect, useState } from 'react';

const Review_application = () => {
    const [applications, setApplications] = useState([]);

    useEffect(() => {
        axios.get('https://crime-server-ten.vercel.app/application_data')
            .then(response => {
                setApplications(response.data);
            })
            .catch(error => {
                console.error("Error fetching data:", error);
            });
    }, []);

    return (
        <div className="w-[90%] mx-auto mt-8">
            <h2 className="text-2xl font-bold mb-6">Review Applications</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {applications.map((app, index) => (
                    <div key={index} className="bg-white shadow-lg rounded-xl p-5">
                        <p><span className="font-semibold">ID:</span> {app._id}</p>
                        <p><span className="font-semibold">Name:</span> {app.name} {app.surname}</p>
                        <p><span className="font-semibold">Father's Name:</span> {app.fatherName}</p>
                        <p><span className="font-semibold">Mother's Name:</span> {app.motherName}</p>
                        <p><span className="font-semibold">Address:</span> {app.address}</p>
                        <p><span className="font-semibold">Contact:</span> {app.contact}</p>
                        <p><span className="font-semibold">Email:</span> {app.email}</p>
                        <p><span className="font-semibold">Date of Birth:</span> {app.dob}</p>
                        <p><span className="font-semibold">Reason:</span> {app.reason}</p>
                        <p className="mt-2">
                            <span className="font-semibold">Resume:</span>{' '}
                            {app.resume?.name ? (
                                <a
                                    href={`https://crime-server-ten.vercel.app/uploads/${app.resume.name}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-600 underline"
                                >
                                    {app.resume.name}
                                </a>
                            ) : (
                                "No file uploaded"
                            )}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Review_application;
