import React from "react";

function JobApplications() {
    const applications = [
        { id: 1, applicant: "Sameera", job: "Frontend Developer" },
        { id: 2, applicant: "John Doe", job: "Backend Developer" },
    ];

    return (
        <div className="card">
            <h3>Job Applications</h3>
            {applications.map(app => (
                <div key={app.id} style={{ borderBottom: "1px solid #eee", padding: "10px 0" }}>
                    <p><strong>Applicant:</strong> {app.applicant}</p>
                    <p><strong>Job:</strong> {app.job}</p>
                    <button style={{ marginRight: "5px" }}>Accept</button>
                    <button style={{ backgroundColor: "#ff4d4d" }}>Reject</button>
                </div>
            ))}
        </div>
    );
}

export default JobApplications;
