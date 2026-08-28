import { ExternalLink, Info } from 'lucide-react';

export function Testimonial() {
  return (
    <section id="evidence" className="section-padding" style={{ background: 'var(--white)' }}>
      <div className="container evidence-card">
        <Info size={34} aria-hidden="true" />
        <div>
          <p className="eyebrow">WHY TEST A NAVIGATION SERVICE?</p>
          <h2>Carers need clarity, but affordability matters</h2>
          <p>
            Carers UK’s State of Caring 2025 survey included 10,539 unpaid carers. It reported that 62% regularly spent their own money on caring costs and 21% were struggling to make ends meet. The proposed pilot therefore uses a fixed scope and should always signpost relevant free services.
          </p>
          <a className="text-link" href="https://www.carersuk.org/media/upzd0h2y/state-of-caring-2025-cost-of-caring-report_v2.pdf" target="_blank" rel="noreferrer">
            Read the source report <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
