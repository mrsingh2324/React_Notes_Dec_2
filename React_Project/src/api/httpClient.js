import axios from "axios";

/**
 * Axios instance configured for demo JSONPlaceholder API.
 * Real projects would set baseURL via environment variables.
 */
export const httpClient = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  headers: {
    Accept: "application/json",
  },
});

export async function fetchNoteForTask(id) {
  const response = await httpClient.get(`/posts/${id}`);
  return response.data;
}
