import { ExternalLink, LogIn } from 'lucide-react';
import { Logo } from './Logo';

interface FooterProps { currentLogo: 'compass' | 'shield' | 'monogram' }

export function Footer({ currentLogo }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-logo"><Logo variant={currentLogo} showTagline={false} /></div>
          <p>The Clara Path is a pre-launch Surrey health and social care navigation pilot. It does not provide care and does not currently accept enquiries, payments, referrals, or sensitive personal information.</p>
        </div>
        <div>
          <h2>Service boundary</h2>
          <p>Information navigation and conversation preparation only. Not medical, legal, regulated financial, emergency, safeguarding, or statutory advocacy advice.</p>
        </div>
        <div>
          <h2>Members Portal</h2>
          <a href="https://members.theclarapath.org/sign-in?redirect_url=/members" target="_blank" rel="noreferrer" style={{ fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.4rem', marginBottom: '1rem', color: 'var(--primary-teal-light)' }}>
            <LogIn size={15} aria-hidden="true" /> Member Sign In <ExternalLink size={14} aria-hidden="true" />
          </a>
          <h2>Useful official links</h2>
          <a href="https://www.surreycc.gov.uk/adults/carers/assessing-your-needs" target="_blank" rel="noreferrer">Surrey carers assessment <ExternalLink size={14} aria-hidden="true" /></a>
          <a href="https://www.cqc.org.uk/care-services" target="_blank" rel="noreferrer">CQC care services <ExternalLink size={14} aria-hidden="true" /></a>
          <a href="https://www.nhs.uk/conditions/social-care-and-support-guide/" target="_blank" rel="noreferrer">NHS social care guide <ExternalLink size={14} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>Phase 1 internal preview · Updated 28 August 2026</span>
        <span>No partnership or regulatory endorsement is implied.</span>
      </div>
    </footer>
  );
}
