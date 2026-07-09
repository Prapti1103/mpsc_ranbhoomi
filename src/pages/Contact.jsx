import { useState } from 'react'
import {
  FiPhoneCall,
  FiMail,
  FiInstagram,
  FiMapPin,
  FiSend,
  FiYoutube,
} from 'react-icons/fi'
import { courses } from '../data/courses.js'
import './Contact.css'

const initialForm = { name: '', phone: '', course: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'कृपया तुमचे नाव लिहा'
    if (!/^[0-9]{10}$/.test(form.phone.trim())) next.phone = 'कृपया वैध १० अंकी मोबाईल नंबर लिहा'
    if (!form.message.trim()) next.message = 'कृपया तुमचा संदेश लिहा'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    // No backend is wired up yet, so the enquiry is handed off to the visitor's
    // email app pre-filled and ready to send. Once the academy has a form
    // backend (e.g. Formspree, Google Sheets via Apps Script, or a custom API),
    // replace this block with a fetch() POST to that endpoint.
    const subject = encodeURIComponent(`कोर्स चौकशी — ${form.name}`)
    const body = encodeURIComponent(
      `नाव: ${form.name}\nमोबाईल: ${form.phone}\nस्वारस्य असलेला कोर्स: ${form.course || 'नमूद नाही'}\n\nसंदेश:\n${form.message}`
    )
    window.location.href = `mailto:pragatipatil965769@gmail.com?subject=${subject}&body=${body}`
    setSent(true)
    setForm(initialForm)
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">संपर्क</span>
          <h1>आजच प्रवेशासाठी संपर्क करा</h1>
          <p style={{ maxWidth: 640 }}>
            कोणत्याही कोर्सबद्दल शंका असल्यास किंवा प्रवेश निश्चित करायचा असल्यास, खालील फॉर्म भरा किंवा थेट कॉल करा.
          </p>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container contact-grid">
          <div className="contact-info">
            <h2>संपर्क तपशील</h2>
            <div className="contact-info__list">
              <a href="tel:+918308523913" className="contact-info__item">
                <span className="contact-info__icon"><FiPhoneCall /></span>
                <div><strong>8308523913</strong><small>अकॅडमी (सामान्य चौकशी)</small></div>
              </a>
              <a href="tel:+919657690692" className="contact-info__item">
                <span className="contact-info__icon"><FiPhoneCall /></span>
                <div><strong>9657690692</strong><small>प्रगती पाटील — इंग्रजी बॅचेस</small></div>
              </a>
              <a href="mailto:pragatipatil965769@gmail.com" className="contact-info__item">
                <span className="contact-info__icon"><FiMail /></span>
                <div><strong>pragatipatil965769@gmail.com</strong><small>ईमेलद्वारे संपर्क</small></div>
              </a>
              <a href="https://www.instagram.com/mpsc_ranbhoomi" target="_blank" rel="noreferrer" className="contact-info__item">
                <span className="contact-info__icon"><FiInstagram /></span>
                <div><strong>mpsc_ranbhoomi
</strong><small>इन्स्टाग्रामवर फॉलो करा</small></div>
              </a>
              <a
  href="https://www.youtube.com/@MPSCरणभूमी"
  target="_blank"
  rel="noreferrer"
  className="contact-info__item"
>
  <span className="contact-info__icon">
    <FiYoutube />
  </span>
  <div>
    <strong>MPSC रणभूमी</strong>
    <small>YouTube वर आमचे व्हिडिओ पाहा</small>
  </div>
</a>
              <div className="contact-info__item contact-info__item--static">
                <span className="contact-info__icon"><FiMapPin /></span>
                <div><strong>महाराष्ट्र, भारत</strong><small>ऑनलाइन बॅचेस — सर्व महाराष्ट्रातून प्रवेश</small></div>
              </div>
            </div>

            <div className="contact-info__hours card">
              <h3>संपर्काची वेळ</h3>
              <p>सोमवार – शनिवार: सकाळी १० ते संध्याकाळी ७</p>
              <p style={{ marginBottom: 0 }}>रविवार: फक्त WhatsApp चौकशीसाठी उपलब्ध</p>
            </div>
          </div>

          <form className="contact-form card" onSubmit={handleSubmit} noValidate>
            <h2>चौकशी फॉर्म</h2>
            {sent && <p className="contact-form__success">तुमचा ईमेल अॅप उघडला आहे — कृपया संदेश पाठवा. आम्ही लवकरच संपर्क करू!</p>}

            <label className="field">
              <span>पूर्ण नाव *</span>
              <input type="text" value={form.name} onChange={update('name')} placeholder="तुमचे नाव" />
              {errors.name && <em>{errors.name}</em>}
            </label>

            <label className="field">
              <span>मोबाईल नंबर *</span>
              <input type="tel" value={form.phone} onChange={update('phone')} placeholder="10 अंकी मोबाईल नंबर" />
              {errors.phone && <em>{errors.phone}</em>}
            </label>

            <label className="field">
              <span>स्वारस्य असलेला कोर्स</span>
              <select value={form.course} onChange={update('course')}>
                <option value="">निवडा (ऐच्छिक)</option>
                {courses.map((c) => (
                  <option key={c.slug} value={c.title}>{c.title}</option>
                ))}
              </select>
            </label>

            <label className="field">
              <span>संदेश *</span>
              <textarea rows={4} value={form.message} onChange={update('message')} placeholder="तुमचा प्रश्न किंवा चौकशी लिहा..." />
              {errors.message && <em>{errors.message}</em>}
            </label>

            <button type="submit" className="btn btn--maroon btn--block">
              संदेश पाठवा <FiSend />
            </button>
            <p className="contact-form__note">फॉर्म सबमिट केल्यावर तुमचे ईमेल अॅप उघडेल, जिथून संदेश थेट आमच्यापर्यंत पाठवला जाईल.</p>
          </form>
        </div>
      </section>
    </>
  )
}
