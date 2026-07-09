import { Link } from 'react-router-dom'
import { FiCheckCircle } from 'react-icons/fi'
import SectionHeading from '../components/SectionHeading.jsx'
import { testSeriesPlans } from '../data/testSeries.js'

export default function TestSeries() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">सराव व मूल्यमापन</span>
          <h1>टेस्ट सिरीज</h1>
          <p style={{ maxWidth: 640 }}>
            नियमित सराव आणि तपशीलवार विश्लेषणाद्वारे परीक्षेचा आत्मविश्वास वाढवा. आमच्या सर्व बॅचेससोबत विषयनिहाय व पूर्ण लांबीच्या चाचण्या समाविष्ट आहेत.
          </p>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <SectionHeading
            eyebrow="टेस्ट सिरीज पर्याय"
            title="प्रत्येक टप्प्यासाठी योग्य सराव चाचण्या"
          />
          <div className="grid grid-3">
            {testSeriesPlans.map((t) => (
              <div className="card" style={{ padding: 26 }} key={t.id}>
                <span className="badge badge--maroon">{t.testsCount}</span>
                <h3 style={{ marginTop: 14 }}>{t.name}</h3>
                <p style={{ fontSize: 14.5, color: 'var(--ink-500)' }}>{t.description}</p>
                <ul className="check-list" style={{ marginTop: 14 }}>
                  {t.includes.map((i) => (
                    <li key={i}><FiCheckCircle /> <span style={{ fontSize: 14 }}>{i}</span></li>
                  ))}
                </ul>
                <p style={{ marginTop: 16, fontWeight: 700, color: 'var(--navy-900)' }}>{t.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="card" style={{ padding: '32px 36px', textAlign: 'center' }}>
            <h2 style={{ marginBottom: 8 }}>टेस्ट सिरीजबद्दल अधिक माहिती हवी आहे?</h2>
            <p style={{ marginBottom: 20 }}>आमच्याशी संपर्क साधा — योग्य बॅच आणि टेस्ट सिरीज निवडण्यास आम्ही तुम्हाला मदत करू.</p>
            <Link to="/contact" className="btn btn--maroon">संपर्क करा</Link>
          </div>
        </div>
      </section>
    </>
  )
}
