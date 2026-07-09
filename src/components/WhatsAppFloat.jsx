import { FaWhatsapp } from 'react-icons/fa'
import './WhatsAppFloat.css'

export default function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href="https://wa.me/918308523913?text=नमस्कार%2C%20मला%20MPSC%20रणभूमी%20Academy%20च्या%20कोर्सबद्दल%20माहिती%20हवी%20आहे."
      target="_blank"
      rel="noreferrer"
      aria-label="व्हॉट्सअॅपवर संपर्क करा"
    >
      <FaWhatsapp size={26} />
    </a>
  )
}
