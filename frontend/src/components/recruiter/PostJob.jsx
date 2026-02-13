import React from "react";

function PostJob() {
    return (
        <div className="card">
            <h2>Post Job</h2>
            <input placeholder="Job Title" style={{ width: "100%", padding: "8px", marginBottom: "10px" }} /><br />
            <input placeholder="Skills required" style={{ width: "100%", padding: "8px", marginBottom: "10px" }} /><br />
            <input placeholder="Budget per hour" style={{ width: "100%", padding: "8px", marginBottom: "10px" }} /><br />
            <button style={{ width: "100%" }}>Post Job</button>
        </div>
    );
}

export default PostJob;
