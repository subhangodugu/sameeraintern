import React from "react";

function Home() {
    return (
        <div style={{ padding: "20px", textAlign: "center" }}>
            <h1>Welcome to FreelanceHub</h1>
            <p>Your one-stop destination for hiring and freelancing.</p>
            <div className="card" style={{ maxWidth: "600px", margin: "20px auto" }}>
                <h3>Connecting Talent with Opportunity</h3>
                <p>Whether you're looking for work or looking for talent, we've got you covered.</p>
                <div style={{ height: "200px", backgroundColor: "#f0f0f0", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px" }}>
                    [Freelance Illustration Placeholder]
                </div>
                <button>Get Started</button>
            </div>
        </div>
    );
}

export default Home;
