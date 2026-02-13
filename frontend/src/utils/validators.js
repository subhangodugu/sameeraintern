export const isEmailValid = (email) => {
    return email.includes("@") && email.includes(".");
};

export const isPasswordStrong = (password) => {
    return password.length >= 6;
};
