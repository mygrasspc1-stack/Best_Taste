import { MARQUEE_WORDS } from '@/lib/site';

/** Decorative orange band of studio capabilities. */
export default function Ticker() {
  return (
    <div className="ticker" aria-hidden="true" dir="ltr">
      <div className="ticker__track">
        {[0, 1].map((copy) => (
          <div className="ticker__group" key={copy}>
            {MARQUEE_WORDS.map((word, i) => (
              <span className="ticker__item" key={`${copy}-${word}`}>
                <span className={`ticker__word ${i % 3 === 1 ? 'is-outline' : ''}`}>{word}</span>
                <i className="ticker__star">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 0c.9 7.2 4.8 11.1 12 12-7.2.9-11.1 4.8-12 12-.9-7.2-4.8-11.1-12-12C7.2 11.1 11.1 7.2 12 0Z" />
                  </svg>
                </i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
