import { useParams } from "react-router-dom";
import { motion } from "framer-motion";

function CourseDetail() {

  const { id } = useParams();

  const courses = [
    {
      id: 1,
      title: "React Development",
      price: 50000,
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
      description:
        "Master React.js from beginner to advanced level.",
      duration: "12 Weeks",
      instructor: "Coach Jeffrey",
    },

    {
      id: 2,
      title: "Backend Development",
      price: 70000,
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
      description:
        "Learn Node.js, Express, MongoDB, and REST APIs.",
      duration: "14 Weeks",
      instructor: "Supremetech Tutor",
    },

    {
      id: 3,
      title: "Cybersecurity",
      price: 90000,
      image:
        "https://images.unsplash.com/photo-1510511459019-5dda7724fd87",
      description:
        "Learn ethical hacking and cybersecurity defense.",
      duration: "16 Weeks",
      instructor: "Cyber Expert",
    },
  ];

  const course = courses.find(
    (item) => item.id === Number(id)
  );

  if (!course) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <h1 className="text-4xl font-bold">
          Course Not Found
        </h1>
      </div>
    );
  }

  return (
    <div className="bg-primary text-white min-h-screen">

      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >

            <img
              src={course.image}
              alt={course.title}
              className="rounded-3xl shadow-2xl w-full"
            />

          </motion.div>

          {/* DETAILS */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >

            <h1 className="text-5xl font-bold mb-6">
              {course.title}
            </h1>

            <p className="text-gray-300 text-lg leading-8 mb-6">

              {course.description}

            </p>

            <div className="space-y-4 mb-8">

              <div className="bg-secondary p-4 rounded-xl">
                <span className="font-bold">Duration:</span>
                {" "}
                {course.duration}
              </div>

              <div className="bg-secondary p-4 rounded-xl">
                <span className="font-bold">Instructor:</span>
                {" "}
                {course.instructor}
              </div>

              <div className="bg-secondary p-4 rounded-xl">
                <span className="font-bold">Price:</span>
                {" "}
                ₦{course.price}
              </div>

            </div>

            <button className="bg-accent px-10 py-4 rounded-xl font-bold hover:scale-105 transition">
              Enroll Now
            </button>

          </motion.div>

        </div>

      </div>

    </div>
  );
}

export default CourseDetail;