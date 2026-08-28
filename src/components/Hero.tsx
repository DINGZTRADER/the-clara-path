import { useState, type FormEvent } from 'react';
import { MapPin, Search, ArrowRight, ShieldCheck, Compass, LogIn } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
  onSearchDirectory: (query: string) => void;
}

export const Hero = ({ onOpenBooking, onSearchDirectory }: HeroProps) => {
  const [query, setQuery] = useState('');

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    onSearchDirectory(query.trim());
    document.getElementById('directory')?.scrollIntoView?.({ behavior: 'smooth' });
  };

  return (
    <section style={{
      position: 'relative',
      padding: '4.5rem 0 5.5rem 0',
      background: 'linear-gradient(135deg, rgba(13, 92, 117, 0.06) 0%, rgba(16, 185, 129, 0.04) 100%)',
      overflow: 'hidden'
    }}>
      {/* Decorative Background Glows */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        right: '-5%',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(16, 185, 129, 0.12) 0%, rgba(255,255,255,0) 70%)',
        pointerEvents: 'none'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="hero-grid">
          
          {/* Left Column: Copy & CTAs */}
          <div>
            <div className="badge" style={{ marginBottom: '1.25rem' }}>
              <Compass size={16} />
              <span>Your Guide to Health &amp; Social Support</span>
            </div>

            <h1 style={{
              fontSize: 'clamp(2.4rem, 4vw, 3.4rem)',
              fontWeight: 800,
              color: 'var(--navy-deep)',
              marginBottom: '1.25rem',
              lineHeight: 1.15
            }}>
              A clearer path through health and social care.
            </h1>

            <p style={{
              fontSize: '1.15rem',
              color: 'var(--slate-medium)',
              marginBottom: '2rem',
              maxWidth: '640px',
              lineHeight: 1.65
            }}>
              The Clara Path helps families understand their options, identify relevant care and support agencies, and prepare for conversations with councils, NHS teams, charities, and regulated providers.
            </p>

            <div style={{
              background: 'var(--white)',
              padding: '1.5rem',
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-lg)',
              marginBottom: '2.5rem',
              border: '1px solid rgba(13, 92, 117, 0.15)'
            }}>
              <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.75rem', color: 'var(--navy-deep)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <MapPin size={18} color="var(--primary-teal)" />
                Find an official starting point
              </div>
              <form className="hero-search" onSubmit={handleSearch}>
                <div style={{ position: 'relative', flex: 1 }}>
                  <label className="sr-only" htmlFor="hero-resource-query">Search official sources by topic</label>
                  <input
                    id="hero-resource-query"
                    type="search"
                    placeholder="Search by topic, such as NHS, assessment, or provider"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.85rem 1rem 0.85rem 2.5rem',
                      borderRadius: 'var(--radius-md)',
                      border: '1.5px solid var(--slate-light)',
                      fontSize: '0.95rem',
                      outline: 'none'
                    }}
                  />
                  <Search size={18} color="var(--slate-medium)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                </div>
                <button
                  type="submit"
                  style={{
                    background: 'var(--accent-emerald)',
                    color: 'white',
                    padding: '0.85rem 1.5rem',
                    borderRadius: 'var(--radius-md)',
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    whiteSpace: 'nowrap'
                  }}
                >
                  View official starting points
                  <ArrowRight size={18} />
                </button>
              </form>
              <div className="hero-source-notes">
                <span>Source-linked guidance</span>
                <span>No eligibility guarantees</span>
                <span>Non-clinical information only</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <button
                onClick={onOpenBooking}
                style={{
                  background: 'var(--primary-teal)',
                  color: 'white',
                  padding: '0.95rem 1.75rem',
                  borderRadius: 'var(--radius-full)',
                  fontWeight: 700,
                  fontSize: '1rem',
                  boxShadow: 'var(--shadow-md)'
                }}
              >
                Open Clara Guide
              </button>
              <a
                href="https://members.theclarapath.org/sign-in?redirect_url=/members"
                target="_blank"
                rel="noreferrer"
                style={{
                  background: 'var(--white)',
                  color: 'var(--primary-teal-dark)',
                  padding: '0.95rem 1.75rem',
                  borderRadius: 'var(--radius-full)',
                  fontWeight: 700,
                  fontSize: '1rem',
                  border: '1.5px solid rgba(13, 92, 117, 0.25)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <LogIn size={18} aria-hidden="true" />
                Member Sign In
              </a>
              <a
                href="#how-it-works"
                style={{
                  color: 'var(--slate-medium)',
                  padding: '0.95rem 1rem',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  textDecoration: 'underline'
                }}
              >
                See How It Works
              </a>
            </div>
          </div>

          {/* Illustrative preview image - not a real client or staff member. */}
          <figure className="hero-visual">
            <img
              src="/images/care-navigation-conversation-v2.webp"
              alt="Illustrative scene of a Black British family discussing care information with a South Asian British professional at home"
              width="1600"
              height="896"
              fetchPriority="high"
            />
            <figcaption className="hero-visual-card">
              <span className="hero-visual-icon"><ShieldCheck size={23} aria-hidden="true" /></span>
              <span><strong>A clearer next conversation</strong><small>Source-linked questions and practical preparation</small></span>
            </figcaption>
            <span className="image-disclosure">AI-generated illustrative image</span>
          </figure>

        </div>
      </div>
    </section>
  );
};
