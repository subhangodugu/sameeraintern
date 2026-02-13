import { useEffect, useState } from "react";
import axios from "axios";

function JobList() {
    const [jobs, setJobs] = useState([]);

    useEffect(() => {
        axios
            .get("http://127.0.0.1:8000/jobs/list/")
            .then((res) => setJobs(res.data));
    }, []);

    return (
        <>
            {jobs.map((job) => (
                <div className="card" key={job.id}>
                    <h3>{job.title}</h3>
                    <p>{job.skills}</p>
                    <p>₹{job.salary}</p>
                </div>
            ))}
        </>
    );
}

export default JobList;
