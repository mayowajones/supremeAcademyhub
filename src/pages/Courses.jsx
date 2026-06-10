import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import SortDropdown from "../components/SortDropdown";
import useCourses from "../hooks/useCourses";
import Loader from "../components/Loader";

function Courses() {
  const { courses, loading } = useCourses();
  const [sortedCourses, setSortedCourses] = useState([]);
  const [searchText, setSearchText] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    setSearchText(searchParams.get("search") || "");
  }, [location.search]);

  const currentCourses = sortedCourses.length > 0 ? sortedCourses : courses;
  const displayCourses = searchText
    ? currentCourses.filter((course) =>
        [course.title, course.description]
          .join(" ")
          .toLowerCase()
          .includes(searchText.toLowerCase())
      )
    : currentCourses;

  const handleSort = (value) => {

    let sorted = [...courses];

    if (value === "low") {
      sorted.sort((a, b) => a.price - b.price);
    }

    if (value === "high") {
      sorted.sort((a, b) => b.price - a.price);
    }

    setSortedCourses(sorted);
  };

  if (loading) {
    return <Loader />;
  }

  const handleSearch = () => {
    const trimmed = searchText.trim();
    if (trimmed) {
      navigate(`/courses?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/courses");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-10">
        <div>
          <h1 className="text-4xl font-bold">Our Courses</h1>
          <p className="mt-2 text-slate-400 max-w-2xl">
            Search for the course program you want and apply directly through the application page.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch gap-3">
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search courses..."
            className="w-full sm:w-80 px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-slate-500"
          />
          <button
            type="button"
            onClick={handleSearch}
            className="form-btn px-6 py-3 rounded-lg font-semibold"
          >
            Search
          </button>
          <SortDropdown onSort={handleSort} />
        </div>
      </div>

      {displayCourses.length === 0 ? (
        <div className="rounded-3xl border border-slate-700 bg-slate-950/80 p-10 text-center text-slate-200">
          <h2 className="text-2xl font-semibold mb-3">No matching courses found</h2>
          <p className="text-slate-400">
            Try another search term, or browse all programs to find the right course for you.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayCourses.map((course) => (
            <ProductCard key={course.id} course={course} />
          ))}
        </div>
      )}

    </div>
  );
}

export default Courses;