import { useState, useEffect } from "react";

function useCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const courseData = [
      {
        id: 1,
        title: "Frontend Development",
        description: "Master HTML, CSS, and JavaScript for modern web development.",
        price: 50000,
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
      },
      {
        id: 2,
        title: "Backend Development",
        description: "Learn server-side programming with Node.js and databases.",
        price: 60000,
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
      },
      {
        id: 3,
        title: "Cybersecurity",
        description: "Learn ethical hacking and cyber defense.",
        price: 90000,
        image: "https://images.unsplash.com/photo-1510511459019-5dda7724fd87",
      },
      {
        id: 4,
        title: "React Development",
        description: "Build modern UIs with React and state management.",
        price: 75000,
        image: "https://images.unsplash.com/photo-1633356122544-f134324ef6db",
      },
      {
        id: 5,
        title: "UI/UX Design",
        description: "Create beautiful and user-friendly interfaces.",
        price: 55000,
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5",
      },
      {
        id: 6,
        title: "Fullstack Development",
        description: "Learn both frontend and backend skills to build complete web applications.",
        price: 85000,
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
      },
      {
        id: 7,
        title: "Graphic Design",
        description: "Master visual design and branding for web and print.",
        price: 50000,
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
      },
      {
        id: 8,
        title: "A.I. Course",
        description: "Discover artificial intelligence, machine learning models, and smart systems.",
        price: 95000,
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
      },
      {
        id: 9,
        title: "Data Science",
        description: "Analyze data, build predictive models, and drive data-based decisions.",
        price: 90000,
        image: "https://images.unsplash.com/photo-1531497865148-12f3206ab8d2",
      },
      {
        id: 10,
        title: "Data Analyst",
        description: "Learn analytics tools, reporting, and data visualization for business insights.",
        price: 70000,
        image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0",
      },
    ];

    setCourses(courseData);
    setLoading(false);
  }, []);

  return {
    courses,
    loading,
  };
}

export default useCourses;