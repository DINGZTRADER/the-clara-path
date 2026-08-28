import { MessageSquarePlus, Compass, FileCheck2, ArrowRight } from 'lucide-react';

interface HowItWorksProps {
  onOpenBooking: () => void;
}

export const HowItWorks = ({ onOpenBooking }: HowItWorksProps) => {
  const steps = [
    {
      num: '01',
      icon: <MessageSquarePlus size={28} color="var(--primary-teal)" />,
      title: 'Share Your Situation',
      desc: 'Share only the minimum information needed to identify your main navigation question. Detailed health records are not part of initial intake.'
    },
    {
      num: '02',
      icon: <Compass size={28} color="var(--accent-emerald)" />,
      title: 'We Map Agencies and Routes',
      desc: 'The pilot operator checks relevant council, NHS, CQC, charity, and regulated-provider sources and records where each item came from.'
    },
    {
      num: '03',
      icon: <FileCheck2 size={28} color="var(--accent-amber)" />,
      title: 'Follow the Blueprint',
      desc: 'You receive questions, official starting points, and a next-action checklist. Decisions remain with the appropriate authority or qualified professional.'
    }
  ];

  return (
    <section id="how-it-works" className="section-padding" style={{ background: 'linear-gradient(180deg, var(--bg-cream) 0%, var(--white) 100%)' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 4rem auto' }}>
          <div className="badge badge-amber" style={{ marginBottom: '1rem' }}>
            <span>HOW IT WORKS</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, marginBottom: '1rem' }}>
            Three Simple Steps to Clarity
          </h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--slate-medium)' }}>
            We help make the health and social care system easier to navigate, while care and professional decisions remain with the relevant agencies.
          </p>
        </div>

        {/* 3 Step Cards Timeline */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2.5rem',
          position: 'relative'
        }}>
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="glass-card"
              style={{
                padding: '2.5rem 2rem',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1.5rem'
                }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--slate-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {step.icon}
                  </div>

                  <span style={{
                    fontSize: '2.5rem',
                    fontWeight: 800,
                    fontFamily: 'var(--font-heading)',
                    color: 'rgba(13, 92, 117, 0.15)'
                  }}>
                    {step.num}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '0.85rem' }}>
                  {step.title}
                </h3>
                <p style={{ color: 'var(--slate-medium)', fontSize: '0.98rem', lineHeight: 1.65 }}>
                  {step.desc}
                </p>
              </div>

              <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary-teal)', fontWeight: 700, fontSize: '0.9rem' }} aria-hidden="true">
                <span>Step {idx + 1}</span><ArrowRight size={16} />
              </div>
            </div>
          ))}
        </div>

        {/* CTA Footer */}
        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
          <button
            onClick={onOpenBooking}
            style={{
              background: 'var(--primary-teal)',
              color: 'white',
              padding: '1rem 2.25rem',
              borderRadius: 'var(--radius-full)',
              fontWeight: 700,
              fontSize: '1.05rem',
              boxShadow: 'var(--shadow-md)'
            }}
          >
            Open Clara Guide
          </button>
        </div>

      </div>
    </section>
  );
};
