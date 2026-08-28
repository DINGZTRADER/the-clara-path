import { useState } from 'react';
import { ChevronRight, LogIn, Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { LogoSwitcher } from './LogoSwitcher';

type LogoVariant = 'compass' | 'shield' | 'monogram';
type AccessibilitySettings = { highContrast: boolean; dyslexiaFont: boolean; fontSize: 'normal' | 'lg' | 'xl' };

interface NavbarProps {
  currentLogo: LogoVariant;
  accessibilitySettings: AccessibilitySettings;
  onUpdateAccessibility: (settings: AccessibilitySettings) => void;
  onOpenBooking: () => void;
}

const navItems = [
  ['Pilot Offer', '#services'],
  ['How It Works', '#how-it-works'],
  ['Conversation Kit', '#conversation-kit'],
  ['Official Sources', '#directory'],
  ['Evidence', '#evidence'],
] as const;

export function Navbar(props: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="site-header">
      <div className="preview-banner">
        <div className="container">
          <strong>Phase 1 preview</strong>
          <span>Pilot not yet accepting enquiries or payments</span>
        </div>
      </div>
      <div className="container navbar-row">
        <a href="#top" aria-label="The Clara Path home"><Logo variant={props.currentLogo} /></a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="nav-actions">
          <div className="desktop-preview-controls">
            <LogoSwitcher
              accessibilitySettings={props.accessibilitySettings}
              onUpdateAccessibility={props.onUpdateAccessibility}
            />
          </div>
          <a
            href="https://members.theclarapath.org/sign-in?redirect_url=/members"
            className="button button-secondary desktop-member-cta"
            target="_blank"
            rel="noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}
          >
            <LogIn size={15} aria-hidden="true" />
            Member Sign In
          </a>
          <button className="button button-primary desktop-cta" onClick={props.onOpenBooking}>
            Open Clara Guide <ChevronRight size={16} aria-hidden="true" />
          </button>
          <button
            className="icon-button mobile-menu-button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
          >
            {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      {mobileMenuOpen && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          <LogoSwitcher
            accessibilitySettings={props.accessibilitySettings}
            onUpdateAccessibility={props.onUpdateAccessibility}
          />
          {navItems.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <a
            href="https://members.theclarapath.org/sign-in?redirect_url=/members"
            className="button button-secondary button-full"
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            <LogIn size={16} aria-hidden="true" /> Member Sign In
          </a>
          <button className="button button-primary button-full" onClick={() => { closeMenu(); props.onOpenBooking(); }}>Open Clara Guide</button>
        </nav>
      )}
    </header>
  );
}
