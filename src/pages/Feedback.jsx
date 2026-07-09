import { useState } from "react";
import { Link } from "react-router-dom";
import { FaStar, FaQuoteLeft } from "react-icons/fa";

import FeedbackCard from "../components/FeedbackCard";
import ImageLightbox from "../components/ImageLightbox";

import {
  studentFeedback,
  reviewScreenshots,
} from "../data/feedback";

import "./Feedback.css";

export default function Feedback() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <>
      {/* Hero */}
      <section className="page-hero feedback-hero">
        <div className="container">
          <span className="eyebrow">Student Testimonials</span>

          <h1>Student Success Stories</h1>

          <p className="feedback-hero__text">
            The trust and appreciation of our students inspire us every day.
            Here are some genuine experiences shared by our learners.
          </p>

          <div className="feedback-stats">

            <div className="feedback-stat">
              <h2>1000+</h2>
              <p>Students</p>
            </div>

            <div className="feedback-stat">
              <h2>4.9</h2>
              <p>Average Rating</p>
            </div>

            <div className="feedback-stat">
              <h2>95%</h2>
              <p>Recommendation</p>
            </div>

            <div className="feedback-stat">
              <h2>100+</h2>
              <p>Reviews</p>
            </div>

          </div>
        </div>
      </section>

      {/* Student Cards */}

      <section className="section section--cream">
        <div className="container">

          <div className="section-title">

            <span className="eyebrow">
              Testimonials
            </span>

            <h2>What Our Students Say</h2>

            <p>
              Real experiences shared by students who have
              learned with MPSC Ranbhoomi Academy.
            </p>

          </div>

          <div className="feedback-grid">

            {studentFeedback.map((student) => (
              <FeedbackCard
                key={student.id}
                student={student}
              />
            ))}

          </div>

        </div>
      </section>

      {/* WhatsApp Reviews */}

      <section className="section">

        <div className="container">

          <div className="section-title">

            <span className="eyebrow">
              Verified Reviews
            </span>

            <h2>WhatsApp Student Feedback</h2>

            <p>
              Authentic feedback received directly from our
              students after completing the courses.
            </p>

          </div>

          <div className="review-scroll">

            {reviewScreenshots.map((img, index) => (

              <div
                key={index}
                className="review-card"
                onClick={() => setSelectedImage(img)}
              >
                <img
                  src={img}
                  alt={`Review ${index + 1}`}
                />
              </div>

            ))}

          </div>

        </div>

      </section>

      {/* Why Students Love Us */}

      <section className="section section--cream">

        <div className="container">

          <div className="section-title">

            <span className="eyebrow">
              Why Choose Us
            </span>

            <h2>Why Students Love MPSC Ranbhoomi</h2>

          </div>

          <div className="feedback-features">

            <div className="feature-box">
              📘
              <h3>Easy Teaching</h3>
              <p>
                Concepts explained in a simple and practical
                manner.
              </p>
            </div>

            <div className="feature-box">
              📝
              <h3>Handwritten Notes</h3>
              <p>
                High-quality PDF notes for revision.
              </p>
            </div>

            <div className="feature-box">
              🎯
              <h3>Exam Focused</h3>
              <p>
                Preparation strictly according to latest exams.
              </p>
            </div>

            <div className="feature-box">
              💬
              <h3>Doubt Solving</h3>
              <p>
                Personal guidance and quick doubt resolution.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="section">

        <div className="container">

          <div className="feedback-cta">

            <FaQuoteLeft className="feedback-cta__icon" />

            <h2>
              Ready to Become Our Next Success Story?
            </h2>

            <p>
              Join thousands of successful students and start
              your preparation with MPSC Ranbhoomi Academy.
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

      {selectedImage && (
        <ImageLightbox
  image={selectedImage}
  images={reviewScreenshots}
  currentIndex={reviewScreenshots.indexOf(selectedImage)}
  onClose={() => setSelectedImage(null)}
  onPrev={() => {
    const current = reviewScreenshots.indexOf(selectedImage);
    const prev =
      (current - 1 + reviewScreenshots.length) %
      reviewScreenshots.length;
    setSelectedImage(reviewScreenshots[prev]);
  }}
  onNext={() => {
    const current = reviewScreenshots.indexOf(selectedImage);
    const next =
      (current + 1) % reviewScreenshots.length;
    setSelectedImage(reviewScreenshots[next]);
  }}
/>
      )}
    </>
  );
}