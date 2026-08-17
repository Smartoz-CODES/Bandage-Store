const GALLERY_IMAGES = Array.from(
  { length: 9 },
  (_, index) => `/assets/images/testimonial-gallery-${index + 1}.png`,
);

const Testimonials = () => {
  return (
    <section className="section testimonials">
      <div className="container testimonials-inner">
        <div className="testimonial-card">
          <h2>What they say about us</h2>

          <img
            src="/assets/images/testimonial-avatar.png"
            alt="Regina Miles"
            className="testimonial-avatar"
          />

          <div className="star-rating" role="img" aria-label="Rated 4 out of 5">
            <span className="star star-filled" aria-hidden="true">
              ★
            </span>
            <span className="star star-filled" aria-hidden="true">
              ★
            </span>
            <span className="star star-filled" aria-hidden="true">
              ★
            </span>
            <span className="star star-filled" aria-hidden="true">
              ★
            </span>
            <span className="star star-empty" aria-hidden="true">
              ★
            </span>
          </div>

          <p className="testimonial-quote">
            "Slate helps you see how many more days you need to work to reach
            your financial goal."
          </p>
          <p className="testimonial-name">Regina Miles</p>
          <p className="testimonial-role">Designer</p>
        </div>

        <div className="testimonial-gallery">
          {GALLERY_IMAGES.map((src, index) => (
            <img key={index} src={src} alt="" loading="lazy" />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
