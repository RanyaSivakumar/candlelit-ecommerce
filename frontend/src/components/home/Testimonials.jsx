
const testimonials = [
  {
    id: 1,
    quote: 'A beautiful addition to my space. The fragrance makes every evening feel special.',
    name: 'Sample Customer 01',
  },
  {
    id: 2,
    quote: 'The packaging is lovely, and the whole experience feels thoughtful and elegant.',
    name: 'Sample Customer 02',
  },
  {
    id: 3,
    quote: 'Such a lovely gift idea. The presentation makes it feel extra special.',
    name: 'Sample Customer 03',
  },
]

function Testimonials() {
  return (
    <section className="testimonials-section" id="testimonials">
      <div className="testimonials-heading">
        <span>✦ WORDS OF WARMTH ✦</span>
        <h2>Little Moments, Lovely Words</h2>
        <p>A little love from the CandleLit community.</p>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((testimonial) => (
          <article className="testimonial-card" key={testimonial.id}>
            <span className="testimonial-stars" aria-label="Sample five-star rating">
              ★★★★★
            </span>

            <span className="testimonial-label">
              SAMPLE REVIEW
            </span>

            <blockquote>
              “{testimonial.quote}”
            </blockquote>

            <div className="testimonial-customer">
              <span className="customer-star">✦</span>
              <span>{testimonial.name}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Testimonials
