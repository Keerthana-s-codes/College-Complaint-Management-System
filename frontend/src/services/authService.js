import api, { withAuthHeader } from "./api";

export const registerApi = async (payload) => {
  const { data } = await api.post("/auth/register", payload);
  return data;
};

export const loginApi = async (payload) => {
  const { data } = await api.post("/auth/login", payload);
  return data;
};

export const getProfileApi = async (token) => {
  const { data } = await api.get("/auth/profile", withAuthHeader(token));
  return data;
};

export const updateProfileApi = async (payload, token) => {
  const { data } = await api.put("/auth/profile", payload, withAuthHeader(token));
  return data;
};
