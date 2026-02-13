import React from "react";
import Profile from "../components/freelancer/Profile";
import JobList from "../components/freelancer/JobList";

function FreelancerDashboard() {
    return (
        <div style={{ padding: "20px" }}>
            <h1>Freelancer Dashboard</h1>
            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                <div style={{ flex: "1", minWidth: "300px" }}>
                    <Profile />
                </div>
                <div style={{ flex: "2", minWidth: "400px" }}>
                    <JobList />
                </div>
            </div>
        </div>
    );
}

export default FreelancerDashboard;
