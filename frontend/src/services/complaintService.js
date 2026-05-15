import api, { withAuthHeader } from "./api";

export const createComplaintApi = async (payload, token) => {
  const { data } = await api.post("/complaints", payload, withAuthHeader(token));
  return data;
};

export const getComplaintsApi = async (token, query = {}) => {
  const { data } = await api.get("/complaints", {
    ...withAuthHeader(token),
    params: query
  });
  return data;
};

export const getComplaintByIdApi = async (id, token) => {
  const { data } = await api.get(`/complaints/${id}`, withAuthHeader(token));
  return data;
};

export const updateComplaintApi = async (id, payload, token) => {
  const { data } = await api.put(`/complaints/${id}`, payload, withAuthHeader(token));
  return data;
};

export const deleteComplaintApi = async (id, token) => {
  const { data } = await api.delete(`/complaints/${id}`, withAuthHeader(token));
  return data;
};
