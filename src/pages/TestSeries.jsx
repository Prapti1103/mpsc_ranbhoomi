import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading.jsx'
import testSeriesPoster from '../assets/tests/test1.jpg'

export default function TestSeries() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">सराव व मूल्यमापन</span>
          <h1>टेस्ट सिरीज</h1>
          <p style={{ maxWidth: 640 }}>
            नियमित सराव आणि तपशीलवार विश्लेषणाद्वारे परीक्षेचा आत्मविश्वास वाढवा.
            आमच्या सर्व बॅचेससोबत विषयनिहाय व पूर्ण लांबीच्या चाचण्या समाविष्ट आहेत.
          </p>
        </div>
      </section>

      {/* Test Series */}
      <section className="section section--cream">
        <div className="container">
          <SectionHeading
            eyebrow="English Test Series 2026"
            title="Admission Open"
          />

          <div className="grid grid-3">

            {/* Live Test Series */}
            <div
              className="card"
              style={{
                overflow: 'hidden',
                padding: 0,
              }}
            >
              <img
                src={testSeriesPoster}
                alt="English Test Series 2026"
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  objectFit: 'contain',
                  background: '#fff',
                }}
              />

              <div style={{ padding: 18 }}>
                <span className="badge badge--maroon">
                  Admission Open
                </span>

                <h3
                  style={{
                    marginTop: 14,
                    marginBottom: 8,
                    fontSize: '1.1rem',
                  }}
                >
                  English Test Series 2026
                </h3>

                <p
                  style={{
                    margin: 0,
                    color: 'var(--ink-500)',
                    fontSize: 14,
                  }}
                >
                  MPSC रणभूमी • English Test Series
                </p>

                <div
                  style={{
                    marginTop: 18,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <strong
                    style={{
                      color: 'var(--maroon)',
                      fontSize: 20,
                    }}
                  >
                    ₹99 / ₹149
                  </strong>

                  <Link
                    to="/contact"
                    className="btn btn--maroon"
                  >
                    Enroll
                  </Link>
                </div>
              </div>
            </div>

            {/* Upcoming */}
            <div
              className="card"
              style={{
                padding: 20,
                minHeight: 420,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
              }}
            >
              <div>
                <span className="badge">Upcoming</span>

                <h3 style={{ marginTop: 18 }}>
                  Advanced English Test Series
                </h3>

                <p
                  style={{
                    marginTop: 10,
                    color: 'var(--ink-500)',
                  }}
                >
                  Coming Soon...
                </p>
              </div>
            </div>

            {/* Upcoming */}
            <div
              className="card"
              style={{
                padding: 20,
                minHeight: 420,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
              }}
            >
              <div>
                <span className="badge">Upcoming</span>

                <h3 style={{ marginTop: 18 }}>
                  Subject-wise Test Series
                </h3>

                <p
                  style={{
                    marginTop: 10,
                    color: 'var(--ink-500)',
                  }}
                >
                  Coming Soon...
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="section section--paper"
        style={{ paddingTop: 0 }}
      >
        <div className="container">
          <div
            className="card"
            style={{
              padding: '32px 36px',
              textAlign: 'center',
            }}
          >
            <h2>Admission Open for English Test Series 2026</h2>

            <p>
              Limited seats are available. Contact us today to secure your
              admission and start your preparation with MPSC Ranbhoomi.
            </p>

            <Link
              to="/contact"
              className="btn btn--maroon"
            >
              Enroll Now
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}