import apiClient from "../api/apiClient";
import { getToken } from "../utils/tokenStorage";

export const login = async (email, password) => {
  const formData = new URLSearchParams();

  formData.append("username", email);
  formData.append("password", password);

  const response = await apiClient.post(
    "/login",
    formData.toString(),
    {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    }
  );

  return response.data;
};

export const register = async (fullName, email, password) => {
  const response = await apiClient.post('/users', {
    full_name: fullName,
    email,
    password,
  });
  return response.data;
};

export const getCurrentUser = async () => {
    const token = await getToken();

    const response = await apiClient.get(
        '/users/me',
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )
    return response.data;
}