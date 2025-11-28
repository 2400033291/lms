import axios from "axios";

const api = axios.create({
  baseURL: "/", // using public folder as fake server
});

// GET all courses
export const getCourses = async () => {
  const response = await api.get("/data/courses.json");
  return response.data;
};

// GET a single course by id
export const getCourseById = async (id) => {
  const all = await getCourses();
  return all.find((c) => c.id === Number(id));
};

