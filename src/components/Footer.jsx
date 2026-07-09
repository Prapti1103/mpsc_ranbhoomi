import { Link } from 'react-router-dom'
import { FiPhoneCall, FiMail, FiInstagram, FiMapPin } from 'react-icons/fi'
import Seal from './Seal.jsx'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__top">
        <div className="footer__brand">
          <div className="footer__brand-row">
            <Seal size={64} />
            <div>
              <strong>MPSC रणभूमी Academy</strong>
              <p>सर्व स्पर्धा परीक्षांसाठी एकच व्यासपीठ — तज्ज्ञ मार्गदर्शन, रेकॉर्डेड लेक्चर्स, हस्तलिखित नोट्स आणि टेस्ट सिरीज.</p>
            </div>
          </div>
        </div>

        <div className="footer__col">
          <h4>क्विक लिंक्स</h4>
          <ul>
            <li><Link to="/courses">कोर्सेस</Link></li>
            <li><Link to="/test-series">टेस्ट सिरीज</Link></li>
            <li><Link to="/demo-lectures">डेमो लेक्चर्स</Link></li>
            <li><Link to="/notes">नोट्स</Link></li>
            <li><Link to="/about">आमच्याबद्दल</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>संपर्क</h4>
          <ul className="footer__contact">
            <li><a href="tel:+918308523913"><FiPhoneCall /> 8308523913</a></li>
            <li><a href="tel:+919657690692"><FiPhoneCall /> 9657690692</a></li>
            <li><a href="mailto:pragatipatil965769@gmail.com"><FiMail /> pragatipatil965769@gmail.com</a></li>
            <li><a href="https://www.instagram.com/mpsc_ranbhoomi" target="_blank" rel="noreferrer"><FiInstagram /> @mpsc_ranbhoomi</a></li>
            <li><span><FiMapPin /> महाराष्ट्र, भारत</span></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>प्रवेशासाठी</h4>
          <p className="footer__cta-text">आजच प्रवेश निश्चित करा — जागा मर्यादित आहेत!</p>
          <Link to="/contact" className="btn btn--gold btn--sm">संपर्क करा</Link>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} MPSC रणभूमी Academy. सर्व हक्क राखीव.</span>
        <span className="footer__credit">Website template — क्लायंटच्या पुरवलेल्या पोस्टर्स/माहितीवर आधारित, अद्ययावत करण्यायोग्य.</span>
      </div>
    </footer>
  )
}
