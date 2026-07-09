import { FiDownload, FiFileText } from 'react-icons/fi'
import SectionHeading from '../components/SectionHeading.jsx'
import { notes } from '../data/notes.js'
import './Notes.css'

export default function Notes() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">अभ्यास साहित्य</span>
          <h1>डेमो नोट्स</h1>
          <p style={{ maxWidth: 640 }}>
            प्रवेश घेण्यापूर्वी आमच्या हस्तलिखित नोट्सचा दर्जा अनुभवा — प्रत्येक विषयातील एक मोफत डेमो नोट डाउनलोड करा.
          </p>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <SectionHeading eyebrow="विषयनिहाय नोट्स" title="मोफत डेमो नोट्स डाउनलोड करा" />
          <div className="grid grid-3">
            {notes.map((n) => (
              <div className="note-card" key={n.id}>
                <span className="note-card__icon"><FiFileText /></span>
                <span className="badge badge--maroon">{n.subject}</span>
                <h3>{n.title}</h3>
                <p>{n.pages} पाने</p>
                {n.fileUrl ? (
                  <a href={n.fileUrl} download className="btn btn--gold btn--sm btn--block">
                    <FiDownload /> डाउनलोड करा
                  </a>
                ) : (
                  <span className="note-card__soon">लवकरच उपलब्ध</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
