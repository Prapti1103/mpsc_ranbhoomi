import CourseCard from '../components/CourseCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { courses } from '../data/courses.js'

export default function Courses() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">आमचे बॅचेस</span>
          <h1>तुमच्यासाठी योग्य कोर्स निवडा</h1>
          <p style={{ maxWidth: 640 }}>
            संपूर्ण अभ्यासक्रमापासून ते इंग्रजी व्याकरण आणि स्पोकन इंग्लिशपर्यंत — प्रत्येक अभ्यासाच्या टप्प्यासाठी योग्य बॅच.
          </p>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <SectionHeading
            eyebrow="सर्व कोर्सेस"
            title="महासंग्राम, रणभूमी व स्पोकन इंग्लिश बॅचेस"
            description="प्रत्येक कोर्सच्या तपशीलासाठी 'अधिक माहिती' वर क्लिक करा."
          />
          <div className="grid grid-3">
            {courses.map((c) => (
              <CourseCard key={c.slug} course={c} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
