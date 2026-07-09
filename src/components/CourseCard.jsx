import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import './CourseCard.css'

export default function CourseCard({ course }) {
  const priceDisplay = course.price
    ? `₹${course.price}/-`
    : course.variants
    ? `₹${Math.min(...course.variants.map((v) => v.price))}/- पासून`
    : ''

  return (
    <article className="course-card">
      <div className="course-card__media">
        <img src={course.image} alt={course.title} loading="lazy" />
        {course.badge && <span className="badge badge--gold course-card__badge">{course.badge}</span>}
      </div>
      <div className="course-card__body">
        <h3>{course.title}</h3>
        <p className="course-card__tagline">{course.tagline}</p>
        <p className="course-card__summary">{course.summary}</p>
        <div className="course-card__footer">
          <span className="course-card__price">{priceDisplay}</span>
          <Link to={`/courses/${course.slug}`} className="btn btn--maroon btn--sm">
            अधिक माहिती <FiArrowRight />
          </Link>
        </div>
      </div>
    </article>
  )
}
