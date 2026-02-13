import { useState } from "react";
import axios from "axios";

function Register() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        role: "freelancer"
    });

    const submit = () => {
        axios.post(
            "http://127.0.0.1:8000/users/register/",
            form
        );
        alert("Registered");
    };

    return (
        <div className="card">
            <h2>Register</h2>

            <input
                placeholder="Name"
                onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                }
            /><br /><br />

            <input
                placeholder="Email"
                onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                }
            /><br /><br />

            <select
                onChange={(e) =>
                    setForm({ ...form, role: e.target.value })
                }
            >
                <option value="freelancer">Freelancer</option>
                <option value="recruiter">Recruiter</option>
            </select>

            <br /><br />
            <button onClick={submit}>Register</button>
        </div>
    );
}

export default Register;
