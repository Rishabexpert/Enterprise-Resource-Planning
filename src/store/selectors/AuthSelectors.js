export const isAuthenticated = (state) => {
    if (state?.authSlice?.token) return true;
    return false;
};
