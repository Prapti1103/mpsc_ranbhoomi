import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section section--paper" style={{ paddingTop: 170, textAlign: 'center' }}>
      <div className="container">
        <span className="eyebrow" style={{ justifyContent: 'center' }}>त्रुटी ४०४</span>
        <h1 style={{ marginTop: 10 }}>ही पेज सापडली नाही</h1>
        <p>तुम्ही शोधत असलेले पान अस्तित्वात नाही किंवा हलवण्यात आले आहे.</p>
        <Link to="/" className="btn btn--maroon">मुख्यपृष्ठावर जा</Link>
      </div>
    </section>
  )
}
