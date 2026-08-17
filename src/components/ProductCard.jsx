import { useNavigate } from 'react-router-dom';

function ProductCard({ course }) {
  const navigate = useNavigate();

  return (
    <div className="course-card">
      <img
        src={course.image}
        alt={course.title}
        className="course-card-image"
      />

      <div className="course-card-body">
        <h2 className="course-card-title">{course.title}</h2>
        <p className="course-card-description">
          {course.description}
        </p>

        <div className="course-card-footer">
          <span className="course-card-price">
            ₦{course.price}
          </span>

          <button
            type="button"
            onClick={() => navigate('/apply')}
            className="course-card-button"
          >
            Enroll
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard