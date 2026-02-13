import React, { useState } from "react";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = () => {
        if (email && password) {
            localStorage.setItem("user", JSON.stringify({ email, role: "freelancer" })); // Mock role
            alert("Login Successful");
            window.location.href = "/";
        } else {
            alert("Please enter credentials");
        }
    };

    return (
        <div className="card" style={{ maxWidth: "400px", margin: "50px auto" }}>
            <h2>Login</h2>
            <input
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
            /><br />
            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
            /><br />
            <button onClick={handleLogin} style={{ width: "100%" }}>Login</button>
        </div>
    );
}

export default Login;
