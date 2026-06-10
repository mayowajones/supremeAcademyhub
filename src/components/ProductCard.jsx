import { useNavigate } from 'react-router-dom';

function ProductCard({ course }) {
  const navigate = useNavigate();

  return (
    <div className="bg-linear-to-br from-slate-950 via-slate-800 to-cyan-700 rounded-3xl overflow-hidden shadow-2xl shadow-cyan-900/40 hover:scale-[1.03] transition-transform duration-300">
      <img
        src={course.image}
        alt={course.title}
        className="w-full h-48 object-cover"
      />

      <div className="p-5 text-white">
        <h2 className="text-xl font-bold">{course.title}</h2>
        <p className="text-slate-100/80 mt-3">
          {course.description}
        </p>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between mt-6 gap-4">
          <span className="font-semibold text-lg">
            ₦{course.price}
          </span>

          <button
            type="button"
            onClick={() => navigate('/apply')}
            className="bg-white text-slate-950 px-5 py-2 rounded-full font-semibold shadow-lg shadow-slate-950/20 hover:bg-slate-100 transition"
          >
            Enroll
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard