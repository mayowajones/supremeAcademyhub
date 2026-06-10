import { motion } from "framer-motion";

function About() {
  return (
    <div className="bg-primary text-white min-h-screen">

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >

            <h1 className="text-5xl md:text-6xl font-bold leading-tight">

              About

              <span className="text-accent">
                {" "}Supremetech Solution
              </span>

            </h1>

            <p className="text-gray-300 mt-8 leading-8 text-lg">

              Supremetech Solution is a modern online tutor platform
              focused on helping students and professionals learn
              technology skills from beginner to advanced level.

              We specialize in Frontend Development, Backend Engineering,
              Cybersecurity, UI/UX Design, Database Systems, and more.

            </p>

            <button className="mt-8 bg-accent px-8 py-4 rounded-xl font-bold hover:scale-105 transition">
              Explore Courses
            </button>

          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >

            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
              alt="About Supremetech"
              className="rounded-3xl shadow-2xl"
            />

          </motion.div>

        </div>

      </section>

      {/* MISSION SECTION */}
      <section className="bg-secondary py-20">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <h2 className="text-4xl font-bold">
              Our Mission
            </h2>

            <p className="text-gray-300 mt-4 max-w-3xl mx-auto leading-8">

              Our mission is to empower African youths and global learners
              with high-demand technology skills that can help them secure
              jobs, freelance opportunities, and build successful careers.

            </p>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* CARD 1 */}
            <div className="bg-primary p-8 rounded-2xl shadow-lg">

              <h3 className="text-2xl font-bold mb-4">
                Professional Tutors
              </h3>

              <p className="text-gray-300 leading-7">

                Learn from experienced developers and industry experts
                with real-world experience.

              </p>

            </div>

            {/* CARD 2 */}
            <div className="bg-primary p-8 rounded-2xl shadow-lg">

              <h3 className="text-2xl font-bold mb-4">
                Flexible Learning
              </h3>

              <p className="text-gray-300 leading-7">

                Access online classes anytime and anywhere using your
                mobile phone or laptop.

              </p>

            </div>

            {/* CARD 3 */}
            <div className="bg-primary p-8 rounded-2xl shadow-lg">

              <h3 className="text-2xl font-bold mb-4">
                Career Support
              </h3>

              <p className="text-gray-300 leading-7">

                Get mentorship, projects, and career guidance to help
                you succeed in the tech industry.

              </p>

            </div>

          </div>

        </div>

      </section>

      {/* TEAM SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center mb-16">

          <h2 className="text-4xl font-bold">
            Why Choose Us
          </h2>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          <div className="bg-secondary p-6 rounded-2xl">
            <h3 className="text-2xl font-bold mb-4">
              1000+
            </h3>

            <p className="text-gray-300">
              Students Trained
            </p>
          </div>

          <div className="bg-secondary p-6 rounded-2xl">
            <h3 className="text-2xl font-bold mb-4">
              50+
            </h3>

            <p className="text-gray-300">
              Tech Courses
            </p>
          </div>

          <div className="bg-secondary p-6 rounded-2xl">
            <h3 className="text-2xl font-bold mb-4">
              24/7
            </h3>

            <p className="text-gray-300">
              Online Support
            </p>
          </div>

          <div className="bg-secondary p-6 rounded-2xl">
            <h3 className="text-2xl font-bold mb-4">
              Remote
            </h3>

            <p className="text-gray-300">
              Learning System
            </p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default About;