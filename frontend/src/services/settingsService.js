
import { apiRequest } from "./api";

const BASE_PATH = "/admin";

export const getAdminProfile = (adminId) => {
    return apiRequest(`${BASE_PATH}/profile/${adminId}`);
};

export const updateAdminProfile = (adminId, profileData) => {
    return apiRequest(`${BASE_PATH}/profile/${adminId}`, {
        method: "PUT",
        body: JSON.stringify(profileData),
    });
};

export const changeAdminPassword = (adminId, passwordData) => {
    return apiRequest(`${BASE_PATH}/change-password/${adminId}`, {
        method: "PUT",
        body: JSON.stringify(passwordData),
    });
};
