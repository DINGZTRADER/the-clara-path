import { Building2, CheckCircle2 } from 'lucide-react';

export function LocalAuthorities() {
  return (
    <section id="authorities" className="section-padding partner-section">
      <div className="container partner-grid">
        <div>
          <div className="badge badge-amber" style={{ marginBottom: '1.25rem' }}>
            <Building2 size={16} aria-hidden="true" />
            <span>FUTURE PARTNERSHIP MODEL</span>
          </div>
          <h2>A pilot must prove value before institutional partnership</h2>
          <p>
            The Clara Path is not currently presented as a council, NHS, charity, or provider partner. The first goal is to validate a safe Surrey navigation service that connects people to existing support without duplicating or providing care.
          </p>
        </div>
        <div className="partner-card">
          <h3>Evidence required before outreach</h3>
          {[
            'Verified operator credentials, insurance, and service boundaries',
            'Consented outcomes from a small paid pilot',
            'A documented referral, privacy, complaints, and safeguarding process',
            'Clear evidence that the service complements free local support',
          ].map((item) => (
            <div className="check-row" key={item}>
              <CheckCircle2 size={20} aria-hidden="true" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
