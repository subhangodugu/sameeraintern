import { Routes, Route } from "react-router-dom";
import Register from "../components/auth/Register";
import JobList from "../components/freelancer/JobList";

function AppRoutes() {
    return (
        <Routes>
            <Route path="/register" element={<Register />} />
            <Route path="/jobs" element={<JobList />} />
        </Routes>
    );
}

export default AppRoutes;
