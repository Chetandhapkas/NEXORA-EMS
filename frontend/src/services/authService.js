
const API_URL = "http://localhost:8080/api/admin";

// Admin Login API
export const loginAdmin = async (email, password) => {

    try {

        const response = await fetch(`${API_URL}/login`, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email: email.trim(),
                password: password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Invalid email or password"
            );
        }

        return data;

    } catch (error) {

        throw error;

    }
};

// Get logged-in admin
export const getLoggedInAdmin = () => {

    const admin = sessionStorage.getItem("admin");

    return admin ? JSON.parse(admin) : null;

};

// Logout admin
export const logoutAdmin = () => {

    sessionStorage.removeItem("admin");

};
