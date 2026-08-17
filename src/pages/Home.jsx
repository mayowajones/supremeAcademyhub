import Hero from "../components/Hero";
import Courses from "./Courses";
import SortDropdown from "../components/SortDropdown";

function noopSort() {
  console.log('home sort');
}

function Home() {
  return (
    <div>
      <Hero />

      <section className="home-features">
        <div className="feature-card">
          <span className="feature-icon">01</span>
          <h3>Career-Focused Learning</h3>
          <p>Build practical digital skills with courses designed for modern tech careers.</p>
        </div>

        <div className="feature-card">
          <span className="feature-icon">02</span>
          <h3>Expert Mentorship</h3>
          <p>Learn from experienced tutors and instructors who guide your growth in real time.</p>
        </div>

        <div className="feature-card">
          <span className="feature-icon">03</span>
          <h3>Flexible Learning</h3>
          <p>Study on your schedule with structured lessons, guided support, and progress tracking.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="mb-6 block md:hidden">
          <SortDropdown onSort={noopSort} />
        </div>

        <h1 className="text-4xl font-bold mb-10 text-center">
          Popular Courses
        </h1>

        <Courses />
      </div>
    </div>
  );
}

export default Home;