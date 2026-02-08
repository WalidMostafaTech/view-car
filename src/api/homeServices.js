import api from "./api";

export const getFaqs = async () => {
  const { data } = await api.get("/faqs");
  return data?.data || [];
};

export const getFeatures = async () => {
  const { data } = await api.get("/features");
  return data?.data || [];
};
