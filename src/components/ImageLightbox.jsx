import { useEffect } from "react";
import { FiX, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "./ImageLightbox.css";

export default function ImageLightbox({
  image,
  images = [],
  currentIndex = 0,
  onClose,
  onPrev,
  onNext,
}) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();

      if (images.length > 1) {
        if (e.key === "ArrowLeft" && onPrev) onPrev();
        if (e.key === "ArrowRight" && onNext) onNext();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [onClose, onPrev, onNext, images.length]);

  return (
    <div
      className="lightbox"
      onClick={onClose}
    >
      <div
        className="lightbox__content"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="lightbox__close"
          onClick={onClose}
        >
          <FiX size={28} />
        </button>

        {images.length > 1 && (
          <>
            <button
              className="lightbox__arrow lightbox__arrow--left"
              onClick={onPrev}
            >
              <FiChevronLeft size={34} />
            </button>

            <button
              className="lightbox__arrow lightbox__arrow--right"
              onClick={onNext}
            >
              <FiChevronRight size={34} />
            </button>
          </>
        )}

        <img
          src={image}
          alt="Student Feedback"
          className="lightbox__image"
        />

        {images.length > 1 && (
          <div className="lightbox__counter">
            {currentIndex + 1} / {images.length}
          </div>
        )}
      </div>
    </div>
  );
}