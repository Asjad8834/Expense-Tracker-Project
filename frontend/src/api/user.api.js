
import axios from "axios";

const API_URL = "http://localhost:3000/api/users";

export const uploadProfilePhoto = async (file) => {
    const formData = new FormData();

    formData.append("profilePhoto", file);

    const response = await axios.post(
        `${API_URL}/me/profile-photo`,
        formData,
        {
            withCredentials: true,
        }
    );

    return response.data;
};

export const removeProfilePhoto = async () => {
    const response = await axios.delete(
        `${API_URL}/me/profile-photo`,
        {
            withCredentials: true,
        }
    );

    return response.data;
};
