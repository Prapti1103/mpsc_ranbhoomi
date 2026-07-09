import { Link } from 'react-router-dom'
import { FiCheckCircle } from 'react-icons/fi'
import instructorPhoto from '../assets/instructor.jpg'
import SectionHeading from '../components/SectionHeading.jsx'
import Seal from '../components/Seal.jsx'
import './About.css'

const values = [
  'सोप्या व मराठीसारख्या सहज पद्धतीने शिकवण्याची पद्धत',
  'रट्टा मारण्याऐवजी ट्रिक्स आणि शॉर्टकट पद्धतीने संकल्पना',
  'प्रत्येक विद्यार्थ्यासाठी वैयक्तिक मार्गदर्शन',
  'मर्यादित प्रवेशामुळे शिक्षकांचे पूर्ण लक्ष',
]

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">आमच्याबद्दल</span>
          <h1>MPSC रणभूमी Academy</h1>
          <p style={{ maxWidth: 640 }}>
            सर्व स्पर्धा परीक्षांची तयारी करणाऱ्या विद्यार्थ्यांसाठी एकच व्यासपीठ — जिथे अभ्यासाची शिस्त, तज्ज्ञ मार्गदर्शन आणि आत्मविश्वास एकत्र येतात.
          </p>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container about-mission">
          <div>
            <span className="eyebrow">आमचे ध्येय</span>
            <h2>प्रत्येक स्पर्धा परीक्षार्थीला यशाच्या जवळ नेणे</h2>
            <p>
              MPSC रणभूमी Academy ची सुरुवात एका साध्या विश्वासातून झाली — योग्य मार्गदर्शन आणि शिस्तबद्ध अभ्यासक्रम असेल, तर प्रत्येक विद्यार्थी स्पर्धा परीक्षेत यश मिळवू शकतो. आज आम्ही महासंग्राम बॅचसारखा संपूर्ण अभ्यासक्रम, MPSC रणभूमी इंग्रजी व्याकरण बॅच आणि अभिनंदन स्पोकन इंग्लिश क्लासेसच्या माध्यमातून हजारो विद्यार्थ्यांच्या तयारीला दिशा देत आहोत.
            </p>
            <ul className="check-list">
              {values.map((v) => (
                <li key={v}><FiCheckCircle /> <span>{v}</span></li>
              ))}
            </ul>
          </div>
          <div className="about-mission__seal">
            <Seal size={220} />
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container instructor-full">
          <div className="instructor-full__photo">
            <img src={instructorPhoto} alt="प्रगती पाटील" />
          </div>
          <div>
            <span className="eyebrow">मार्गदर्शक</span>
            <h2>प्रगती पाटील</h2>
            <p className="instructor-full__qual">M.Sc, B.Ed, M.A English — इंग्रजी विषयातील तज्ज्ञ मार्गदर्शक</p>
            <p>
              प्रगती पाटील यांनी इंग्रजी विषयातील पदव्युत्तर शिक्षण आणि अध्यापनशास्त्रातील पदवी (B.Ed) घेतली असून, त्यांचा भर नेहमी संकल्पना सोप्या भाषेत, मराठीसारख्या सहज पद्धतीने समजावण्यावर असतो. &ldquo;इंग्रजी विषयाची भीती कायमची दूर करणे&rdquo; हे त्यांच्या शिकवण्यामागचे मुख्य सूत्र आहे.
            </p>
            <p>
              MPSC रणभूमी — English Grammar Batch आणि अभिनंदन Spoken English Classes या दोन्ही बॅचेसच्या त्या मुख्य मार्गदर्शक आहेत, जिथे त्या Basic पासून Advanced पर्यंत इंग्रजी व्याकरण आणि आत्मविश्वासपूर्ण संभाषण कौशल्य शिकवतात.
            </p>
            <Link to="/courses" className="btn btn--gold btn--sm">त्यांचे कोर्सेस बघा</Link>
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <SectionHeading
            eyebrow="आमची कार्यपद्धती"
            title="अभ्यासाला दिशा देणारी शिस्तबद्ध पद्धत"
            align="center"
          />
          <div className="grid grid-3">
            <div className="feature-card">
              <h3>१. संकल्पना स्पष्टीकरण</h3>
              <p>प्रत्येक विषयातील मूळ संकल्पना सोप्या उदाहरणांसह समजावल्या जातात.</p>
            </div>
            <div className="feature-card">
              <h3>२. सराव व टेस्ट सिरीज</h3>
              <p>विषयनिहाय आणि पूर्ण लांबीच्या चाचण्यांद्वारे नियमित सराव.</p>
            </div>
            <div className="feature-card">
              <h3>३. वैयक्तिक मार्गदर्शन</h3>
              <p>शंका निरसन आणि प्रगतीचा आढावा घेत योग्य दिशेने वाटचाल.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
