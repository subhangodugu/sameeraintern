import React from "react";
import PostJob from "./PostJob";
import JobApplications from "./JobApplications";

function RecruiterDashboard() {
    return (
        <div style={{ padding: "20px" }}>
            <h1>Recruiter Dashboard</h1>
            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                <div style={{ flex: "1", minWidth: "300px" }}>
                    <PostJob />
                </div>
                <div style={{ flex: "1", minWidth: "300px" }}>
                    <JobApplications />
                </div>
            </div>
        </div>
    );
}

export default RecruiterDashboard;
