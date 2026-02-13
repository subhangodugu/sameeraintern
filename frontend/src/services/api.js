export const api = {
    get: (url) => {
        console.log("GET request to:", url);
        return Promise.resolve({ data: [] });
    },
    post: (url, data) => {
        console.log("POST request to:", url, "Data:", data);
        return Promise.resolve({ success: true });
    }
};
