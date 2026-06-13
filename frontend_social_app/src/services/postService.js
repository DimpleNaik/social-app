import apiClient from "../api/apiClient";
import { getToken } from "../utils/tokenStorage";

const authHeader = async () => {
  const token = await getToken();
  return { Authorization: `Bearer ${token}` };
};

export const getPosts = async ({ limit = 10, skip = 0, search = "" } = {}) => {
  const response = await apiClient.get("/posts/", {
    headers: await authHeader(),
    params: { limit, skip, search },
  });
  return response.data;
};

export const createPost = async (title, content, published = true) => {
  const response = await apiClient.post(
    "/posts/",
    { title, content, published },
    { headers: await authHeader() }
  );
  return response.data;
};

export const updatePost = async (postId, title, content, published) => {
  const response = await apiClient.put(
    `/posts/${postId}`,
    { title, content, published },
    { headers: await authHeader() }
  );
  return response.data;
};

export const deletePost = async (postId) => {
  await apiClient.delete(`/posts/${postId}`, {
    headers: await authHeader(),
  });
};

export const toggleLike = async (postId, dir) => {
  const response = await apiClient.post(
    "/likes/",
    { post_id: postId, dir },
    { headers: await authHeader() }
  );
  return response.data;
};
