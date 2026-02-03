import api from "./api";

export const getAboutUsPage = async () => {
  const { data } = await api.get("/aboutus");
  return data?.data || [];
};

export const getBlogs = async () => {
  const { data } = await api.get("/blogs");
  return data || [];
};

export const getBlogDetailsPage = async (id) => {
  const { data } = await api.get(`/blogs/${id}`);
  return data?.data || [];
};
