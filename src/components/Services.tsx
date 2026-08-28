import { MapPin, PoundSterling, Compass, UserCheck, CheckCircle2 } from 'lucide-react';

export const Services = () => {
  const services = [
    {
      icon: <MapPin size={26} color="var(--primary-teal)" />,
      title: 'Agency and Service Mapping',
      description: 'We identify relevant statutory, charitable, and regulated service routes for your Surrey postcode area.',
      features: ['Direct source links', 'Publisher and date recorded', 'No invented provider ratings']
    },
    {
      icon: <PoundSterling size={26} color="#10B981" />,
      title: 'System and Funding Navigation',
      description: 'We organise plain-language public information about council assessments, NHS CHC, and carers’ support.',
      features: ['Information, not eligibility decisions', 'Questions for the relevant authority', 'Referral to qualified advice where needed']
    },
    {
      icon: <Compass size={26} color="#F59E0B" />,
      title: 'Bespoke Navigation Roadmap',
      description: 'The proposed pilot delivers a source-linked navigation pack after a structured conversation.',
      features: ['Priority action checklist', 'Questions for appointments', 'One clarification email']
    },
    {
      icon: <UserCheck size={26} color="var(--primary-teal-dark)" />,
      title: 'Conversation Preparation',
      description: 'We help you prepare facts and questions for conversations; we do not provide legal or statutory advocacy.',
      features: ['Meeting question list', 'Document organisation prompts', 'Clear referral boundaries']
    }
  ];

  return (
    <section id="services" className="section-padding" style={{ background: 'var(--white)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 4rem auto' }}>
          <div className="badge" style={{ marginBottom: '1rem' }}>
            <span>PROPOSED SURREY PILOT</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, marginBottom: '1.25rem' }}>
            One fixed-scope Navigation Pack
          </h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--slate-medium)' }}>
            We navigate the health and social care system and help identify possible agencies. We do not provide personal care, clinical services, legal advice, or eligibility decisions.
          </p>
        </div>

        <figure className="service-story-image">
          <img
            src="/images/carer-preparing-questions-v2.webp"
            alt="Illustrative scene of an East Asian British carer preparing questions and organising information at home"
            width="1100"
            height="825"
            loading="lazy"
          />
          <figcaption>
            <span className="eyebrow">PREPARE WITH CONFIDENCE</span>
            <h3>Bring the right questions to the right organisation.</h3>
            <p>The pilot is designed to help carers organise what they know, identify reliable starting points, and prepare for their next conversation.</p>
            <small>AI-generated illustrative image - not an actual client.</small>
          </figcaption>
        </figure>

        {/* 4 Consultancy Services Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
          gap: '2rem'
        }}>
          {services.map((service, idx) => (
            <div
              key={idx}
              style={{
                background: 'var(--bg-cream)',
                borderRadius: 'var(--radius-lg)',
                padding: '2rem',
                border: '1px solid var(--slate-subtle)',
                transition: 'var(--transition-normal)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--white)',
                  boxShadow: 'var(--shadow-sm)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.25rem'
                }}>
                  {service.icon}
                </div>

                <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.85rem' }}>
                  {service.title}
                </h3>
                <p style={{ color: 'var(--slate-medium)', fontSize: '0.95rem', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                  {service.description}
                </p>
              </div>

              <div style={{ borderTop: '1px solid rgba(13, 92, 117, 0.1)', paddingTop: '1rem' }}>
                {service.features.map((feat, fIdx) => (
                  <div key={fIdx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--slate-dark)', marginBottom: '0.4rem' }}>
                    <CheckCircle2 size={15} color="var(--accent-emerald)" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
