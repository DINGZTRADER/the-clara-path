import type { FormEvent } from 'react';
import { ExternalLink, MapPin, Search, ShieldCheck } from 'lucide-react';

interface DirectorySearchProps {
  query: string;
  onQueryChange: (query: string) => void;
}

const officialStartingPoints = [
  {
    name: 'Surrey County Council: carers assessment',
    description: 'Understand who can request a free carer’s assessment and what happens next.',
    href: 'https://www.surreycc.gov.uk/adults/carers/assessing-your-needs',
    source: 'Surrey County Council',
  },
  {
    name: 'Action for Carers Surrey',
    description: 'Find free local information, support, events, and registration for unpaid carers.',
    href: 'https://www.actionforcarers.org.uk/',
    source: 'Registered Surrey charity',
  },
  {
    name: 'Care Quality Commission: find care services',
    description: 'Check registered providers, inspection information, and current ratings directly.',
    href: 'https://www.cqc.org.uk/care-services',
    source: 'Care Quality Commission',
  },
  {
    name: 'NHS Continuing Healthcare guidance',
    description: 'Read the NHS overview of eligibility, assessment, and review routes.',
    href: 'https://www.nhs.uk/conditions/social-care-and-support-guide/money-work-and-benefits/nhs-continuing-healthcare/',
    source: 'NHS',
  },
  {
    name: 'Age UK Surrey: information and advice',
    description: 'Free independent information, care advice, and support for older residents and carers in Surrey.',
    href: 'https://www.ageuk.org.uk/surrey/',
    source: 'Registered Surrey charity',
  },
  {
    name: 'Mind: support for carers',
    description: 'National mental health information and practical support options for carers, friends, and family.',
    href: 'https://www.mind.org.uk/information-support/helping-someone-else/carers-friends-family-coping-support/support-for-you/',
    source: 'Mind',
  },
  {
    name: 'Carers UK: statutory rights & financial guidance',
    description: 'National overview of carer benefits, council assessment rights, and workplace support.',
    href: 'https://www.carersuk.org/help-and-advice/',
    source: 'Carers UK',
  },
  {
    name: 'NHS Carer Breaks & Respite Care guide',
    description: 'Understand how council and NHS assessments can help arrange replacement care and respite.',
    href: 'https://www.nhs.uk/conditions/social-care-and-support-guide/support-and-benefits-for-carers/carer-breaks-and-respite-care/',
    source: 'NHS',
  },
];

export function DirectorySearch({ query, onQueryChange }: DirectorySearchProps) {
  const normalisedQuery = query.trim().toLowerCase();
  const filteredItems = officialStartingPoints.filter((item) =>
    !normalisedQuery || `${item.name} ${item.description} ${item.source}`.toLowerCase().includes(normalisedQuery),
  );

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    document.getElementById('official-results')?.focus();
  };

  return (
    <section id="directory" className="section-padding" style={{ background: 'var(--slate-subtle)' }}>
      <div className="container">
        <div style={{ marginBottom: '2rem', maxWidth: '780px' }}>
          <div className="badge" style={{ marginBottom: '0.85rem' }}>
            <MapPin size={16} aria-hidden="true" />
            <span>VERIFIED STARTING POINTS</span>
          </div>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 800, marginBottom: '0.75rem' }}>
            Begin with official care information
          </h2>
          <p style={{ color: 'var(--slate-medium)', fontSize: '1.05rem' }}>
            This preview does not operate a provider directory. Use these direct public sources while the Surrey pilot is being prepared.
          </p>
        </div>

        <form className="glass-card directory-search" onSubmit={handleSubmit} role="search">
          <label htmlFor="resource-search" className="sr-only">Filter official care resources</label>
          <Search size={18} aria-hidden="true" />
          <input
            id="resource-search"
            type="search"
            placeholder="Filter by topic, such as NHS, assessment, or provider"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
          />
          <button type="submit" className="button button-secondary">Filter</button>
        </form>

        <div id="official-results" tabIndex={-1} className="resource-grid" aria-live="polite">
          {filteredItems.length ? filteredItems.map((item) => (
            <article key={item.href} className="resource-card">
              <div>
                <span className="source-label"><ShieldCheck size={15} aria-hidden="true" />{item.source}</span>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </div>
              <a href={item.href} target="_blank" rel="noreferrer" className="text-link">
                Open official source <ExternalLink size={15} aria-hidden="true" />
              </a>
            </article>
          )) : (
            <p className="empty-state">No resource matches that topic. Clear the filter to see all official starting points.</p>
          )}
        </div>
        <p className="source-note">Links checked for this Phase 1 preview on 28 August 2026. Always confirm current details on the linked official page.</p>
      </div>
    </section>
  );
}
