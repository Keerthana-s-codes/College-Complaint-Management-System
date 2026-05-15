import api, { withAuthHeader } from "./api";

export const getUsersApi = async (token) => {
  const { data } = await api.get("/users", withAuthHeader(token));
  return data;
};

export const updateUserRoleApi = async (id, role, token) => {
  const { data } = await api.patch(`/users/${id}/role`, { role }, withAuthHeader(token));
  return data;
};

