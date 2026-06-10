import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const API_URL = `${API_BASE_URL}/courses`;


// GET ALL COURSES
const getCourses = async () => {

  const response = await axios.get(API_URL);

  return response.data;
};


// GET SINGLE COURSE
const getCourse = async (id) => {

  const response = await axios.get(
    `${API_URL}/${id}`
  );

  return response.data;
};


// CREATE COURSE
const createCourse = async (
  courseData,
  token
) => {

  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await axios.post(
    API_URL,
    courseData,
    config
  );

  return response.data;
};


// DELETE COURSE
const deleteCourse = async (
  id,
  token
) => {

  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await axios.delete(
    `${API_URL}/${id}`,
    config
  );

  return response.data;
};


const CourseService = {
  getCourses,
  getCourse,
  createCourse,
  deleteCourse,
};

export default CourseService;