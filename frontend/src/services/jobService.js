export const getJobs = () => {
    return Promise.resolve([{ id: 1, title: "Mock Job", pay: "₹500/hr" }]);
};

export const postJob = (jobData) => {
    return Promise.resolve({ success: true });
};
