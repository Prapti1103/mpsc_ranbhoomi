import { Link } from 'react-router-dom'
import {
  FiArrowRight, FiPlayCircle, FiFileText, FiUsers, FiAward,
} from 'react-icons/fi'
import {
  FaBook, FaLandmark, FaGlobeAmericas, FaBalanceScale, FaLanguage, FaCalculator,
} from 'react-icons/fa'
import Seal from '../components/Seal.jsx'
import CourseCard from '../components/CourseCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { courses } from '../data/courses.js'
import instructorPhoto from '../assets/instructor.jpg'
import './Home.css'

const subjects = [
  { icon: <FaBook />, label: 'इंग्रजी व्याकरण' },
  { icon: <FaLandmark />, label: 'इतिहास' },
  { icon: <FaGlobeAmericas />, label: 'भूगोल व अर्थशास्त्र' },
  { icon: <FaBalanceScale />, label: 'राज्यशास्त्र व बुद्धिमत्ता' },
  { icon: <FaLanguage />, label: 'मराठी व्याकरण' },
  { icon: <FaCalculator />, label: 'गणित व ICDS' },
  { icon: <FiAward />, label: 'सामान्य ज्ञान' },
]

const whyUs = [
  { icon: <FiPlayCircle />, title: '१००% रेकॉर्डेड लेक्चर्स', text: 'कधीही, कुठेही, स्वतःच्या वेळेनुसार अभ्यास करा.' },
  { icon: <FiFileText />, title: 'हस्तलिखित PDF नोट्स', text: 'सर्व विषयांसाठी नीटनेटक्या, मुद्देसूद हस्तलिखित नोट्स.' },
  { icon: <FiUsers />, title: 'मर्यादित जागा', text: 'प्रत्येक विद्यार्थ्यावर वैयक्तिक लक्ष देण्यासाठी मर्यादित प्रवेश.' },
  { icon: <FiAward />, title: 'तज्ज्ञ शिक्षकांचे मार्गदर्शन', text: 'अनुभवी व तज्ज्ञ शिक्षकांकडून सखोल मार्गदर्शन.' },
]

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__copy">
            <span className="eyebrow">सर्व स्पर्धा परीक्षांसाठी</span>
            <h1>
              &ldquo;महासंग्राम&rdquo; बॅच <span className="hero__year">२०२६</span>
            </h1>
            <p className="hero__sub">
              MPSC, सरळसेवा भरती व सर्व स्पर्धा परीक्षांची तयारी — सर्व विषय एकाच प्लॅटफॉर्मवर, रेकॉर्डेड लेक्चर्स, हस्तलिखित नोट्स आणि तज्ज्ञ मार्गदर्शनासह.
            </p>
            <div className="hero__cta">
              <Link to="/courses" className="btn btn--gold">
                कोर्सेस बघा <FiArrowRight />
              </Link>
              <Link to="/contact" className="btn btn--ghost-light">
                मोफत सल्ला घ्या
              </Link>
            </div>
            <div className="hero__stats">
              <div className="stat"><strong>७+</strong><span>मुख्य विषय</span></div>
              <div className="stat"><strong>३</strong><span>बॅचेस उपलब्ध</span></div>
              <div className="stat"><strong>१००%</strong><span>रेकॉर्डेड लेक्चर्स</span></div>
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero__photo-wrap">
              <img src={instructorPhoto} alt="प्रगती पाटील — MPSC रणभूमी Academy" className="hero__photo" />
              <div className="hero__seal"><Seal size={104} /></div>
            </div>
          </div>
        </div>
      </section>

      {/* SUBJECTS RIBBON */}
      <section className="section section--paper section--tight">
        <div className="container">
          <div className="subjects-ribbon">सर्व विषय एकाच प्लॅटफॉर्मवर!</div>
          <div className="subjects-grid">
            {subjects.map((s) => (
              <div className="subject-chip" key={s.label}>
                <span className="subject-chip__icon">{s.icon}</span>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="section section--cream">
        <div className="container">
          <SectionHeading
            eyebrow="आमची वैशिष्ट्ये"
            title="स्पर्धा परीक्षेच्या तयारीसाठी योग्य निवड, का?"
            description="प्रत्येक विद्यार्थ्याला दर्जेदार शिक्षण आणि वैयक्तिक लक्ष मिळावे यासाठी आम्ही बॅचमधील जागा मुद्दाम मर्यादित ठेवतो."
          />
          <div className="grid grid-4">
            {whyUs.map((f) => (
              <div className="feature-card" key={f.title}>
                <span className="feature-card__icon">{f.icon}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COURSES PREVIEW */}
      <section className="section section--paper">
        <div className="container">
          <SectionHeading
            eyebrow="आमचे बॅचेस"
            title="तुमच्या गरजेनुसार योग्य बॅच निवडा"
            description="पूर्ण अभ्यासक्रम, केवळ इंग्रजी व्याकरण किंवा स्पोकन इंग्लिश — प्रत्येकासाठी योग्य पर्याय उपलब्ध."
          />
          <div className="grid grid-3">
            {courses.map((c) => (
              <CourseCard key={c.slug} course={c} />
            ))}
          </div>
        </div>
      </section>

      {/* INSTRUCTOR PREVIEW */}
      <section className="section section--dark">
        <div className="container instructor-preview">
          <div className="instructor-preview__photo">
            <img src={instructorPhoto} alt="प्रगती पाटील" />
          </div>
          <div className="instructor-preview__copy">
            <span className="eyebrow">मार्गदर्शक</span>
            <h2>प्रगती पाटील</h2>
            <p className="instructor-preview__qual">M.Sc, B.Ed, M.A English — इंग्रजी विषयातील तज्ज्ञ मार्गदर्शक</p>
            <p>
              सोप्या आणि मराठीसारख्या सहज पद्धतीने इंग्रजी शिकवण्याचा अनुभव. रट्टा मारण्याऐवजी ट्रिक्स आणि शॉर्टकट पद्धतीने संकल्पना समजावून, हजारो विद्यार्थ्यांचा इंग्रजीबद्दलचा आत्मविश्वास वाढवला आहे.
            </p>
            <Link to="/about" className="btn btn--gold btn--sm">
              संपूर्ण प्रोफाइल बघा <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="section section--tight cta-banner">
        <div className="container cta-banner__inner">
          <div>
            <h2>आजच प्रवेश निश्चित करा!</h2>
            <p>मर्यादित जागा उपलब्ध — तुमची जागा आजच सुरक्षित करा.</p>
          </div>
          <div className="cta-banner__actions">
            <Link to="/courses" className="btn btn--maroon">कोर्सेस बघा</Link>
            <Link to="/contact" className="btn btn--ghost-dark">संपर्क करा</Link>
          </div>
        </div>
      </section>
    </>
  )
}
