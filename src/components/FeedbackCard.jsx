import { FaStar } from "react-icons/fa";
import "./FeedbackCard.css";

export default function FeedbackCard({ student }) {
  return (
    <article className="feedback-card">
      <div className="feedback-card__top">
        <img
          src={student.photo}
          alt="Student"
          className="feedback-card__image"
        />

        <div className="feedback-card__content">
          <span className="feedback-card__course">
            {student.course}
          </span>

          <div className="feedback-card__stars">
            {[...Array(student.rating)].map((_, i) => (
              <FaStar key={i} />
            ))}
          </div>

          <p className="feedback-card__review">
            "{student.review}"
          </p>
        </div>
      </div>
    </article>
  );
}