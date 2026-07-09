import { useParams, Link, Navigate } from 'react-router-dom'
import { FiCheckCircle, FiArrowLeft } from 'react-icons/fi'
import { getCourseBySlug } from '../data/courses.js'
import './CourseDetail.css'

export default function CourseDetail() {
  const { slug } = useParams()
  const course = getCourseBySlug(slug)

  if (!course) return <Navigate to="/courses" replace />

  return (
    <>
      <section className="page-hero course-hero">
        <div className="container course-hero__inner">
          <div>
            <Link to="/courses" className="course-hero__back"><FiArrowLeft /> सर्व कोर्सेस</Link>
            {course.badge && <span className="badge badge--gold" style={{ marginTop: 14 }}>{course.badge}</span>}
            <h1 style={{ marginTop: 12 }}>{course.title}</h1>
            <p style={{ maxWidth: 560 }}>{course.tagline}</p>
          </div>
          <img src={course.image} alt={course.title} className="course-hero__img" />
        </div>
      </section>

      <section className="section section--paper">
        <div className="container course-detail-grid">
          <div className="course-detail-main">
            <h2>कोर्सबद्दल</h2>
            <p>{course.summary}</p>

            {course.subjects && (
              <>
                <h3>समाविष्ट विषय</h3>
                <div className="pill-row">
                  {course.subjects.map((s) => (
                    <span className="pill" key={s}>{s}</span>
                  ))}
                </div>
              </>
            )}

            <h3>तुम्हाला काय मिळेल</h3>
            <ul className="check-list">
              {course.features.map((f) => (
                <li key={f}><FiCheckCircle /> <span>{f}</span></li>
              ))}
            </ul>

            {course.idealFor && (
              <>
                <h3>कोणासाठी उपयुक्त?</h3>
                <p>{course.idealFor}</p>
              </>
            )}
          </div>

          <aside className="course-detail-side">
            <div className="card course-detail-card">
              {course.price && (
                <div className="course-detail-card__price">
                  <span>₹{course.price}/-</span>
                  {course.priceNote && <small>{course.priceNote}</small>}
                </div>
              )}

              {course.variants && (
                <div className="course-detail-card__variants">
                  {course.variants.map((v) => (
                    <div className="course-detail-card__variant" key={v.name}>
                      <span>{v.name}</span>
                      <strong>₹{v.price}/-</strong>
                    </div>
                  ))}
                </div>
              )}

              {course.duration && <p><strong>कालावधी:</strong> {course.duration}</p>}
              {course.mode && <p><strong>माध्यम:</strong> {course.mode}</p>}
              {course.instructor && <p><strong>मार्गदर्शक:</strong> {course.instructor}</p>}
              {course.guarantee && <p className="course-detail-card__guarantee">✓ {course.guarantee}</p>}

              <Link to="/contact" className="btn btn--gold btn--block">प्रवेश घ्या</Link>
              <a href="tel:+918308523913" className="btn btn--ghost-dark btn--block" style={{ marginTop: 10 }}>
                कॉल करा: 8308523913
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
