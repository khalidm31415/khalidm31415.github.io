import { FAQ_ITEMS } from '../data/profileData';

export function FaqSection() {
  return (
    <section className="faq-section no-print" aria-labelledby="faq-heading">
      <div className="section-header">
        <h2 id="faq-heading" className="section-title">
          Commonly Asked Questions
        </h2>
      </div>

      <div className="faq-list">
        {FAQ_ITEMS.map((item, idx) => (
          <article key={item.question} className="surface-card faq-card">
            <h3 className="faq-question">
              <span className="faq-q-prefix" aria-hidden="true">
                Q{idx + 1}.
              </span>
              <span>{item.question}</span>
            </h3>
            <p className="faq-answer">{item.answer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
