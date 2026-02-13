export const login = (credentials) => {
    return Promise.resolve({ user: { email: credentials.email, role: "freelancer" } });
};

export const register = (userData) => {
    return Promise.resolve({ success: true });
};
