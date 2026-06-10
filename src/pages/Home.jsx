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