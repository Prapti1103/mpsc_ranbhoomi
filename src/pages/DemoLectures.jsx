import { useState } from 'react'
import { FiPlay, FiClock } from 'react-icons/fi'
import SectionHeading from '../components/SectionHeading.jsx'
import { lectures } from '../data/lectures.js'
import './DemoLectures.css'

export default function DemoLectures() {
  const [playingId, setPlayingId] = useState(null)

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">मोफत पहा</span>
          <h1>डेमो लेक्चर्स</h1>
          <p style={{ maxWidth: 640 }}>
            प्रवेश घेण्यापूर्वी आमची शिकवण्याची पद्धत अनुभवा — प्रत्येक विषयातील एक मोफत डेमो लेक्चर येथे उपलब्ध आहे.
          </p>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <SectionHeading eyebrow="विषयनिहाय डेमो" title="मोफत डेमो लेक्चर्स बघा" />
          <div className="grid grid-3">
            {lectures.map((l) => (
              <div className="lecture-card" key={l.id}>
                <div className="lecture-card__media">
                  {l.youtubeId && playingId === l.id ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${l.youtubeId}?autoplay=1`}
                      title={l.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : l.youtubeId ? (
                    <button className="lecture-card__thumb" onClick={() => setPlayingId(l.id)}>
                      <img
                        src={`https://img.youtube.com/vi/${l.youtubeId}/hqdefault.jpg`}
                        alt={l.title}
                        loading="lazy"
                      />
                      <span className="lecture-card__play"><FiPlay /></span>
                    </button>
                  ) : (
                    <div className="lecture-card__placeholder">
                      <span>लवकरच उपलब्ध</span>
                    </div>
                  )}
                </div>
                <div className="lecture-card__body">
                  <span className="badge badge--maroon">{l.subject}</span>
                  <h3>{l.title}</h3>
                  <p className="lecture-card__course">{l.course}</p>
                  <span className="lecture-card__duration"><FiClock /> {l.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
