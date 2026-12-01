import API from "./api";

// Signup API
export const registerUser = async (userData) => {
  const response = await API.post(
    "/api/auth/register",
    userData
  );

  return response.data;
};

// Login API
export const loginUser = async (userData) => {
  const response = await API.post(
    "/api/auth/login",
    userData
  );

  return response.data;
};