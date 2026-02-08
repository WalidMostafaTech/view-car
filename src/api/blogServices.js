import api from "./api";

export const getBlogs = async () => {
  const { data } = await api.get("/blogs");
  return data || {};
};

export const getBlogDetails = async (id) => {
  const { data } = await api.get(`/blogs/${id}`);
  return data?.data || [];
};
