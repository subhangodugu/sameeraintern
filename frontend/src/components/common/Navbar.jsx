import { Link } from "react-router-dom";

function Navbar() {
    return (
        <div className="navbar">
            <Link to="/">Home</Link> |
            <Link to="/register"> Register</Link> |
            <Link to="/jobs"> Jobs</Link>
        </div>
    );
}

export default Navbar;
