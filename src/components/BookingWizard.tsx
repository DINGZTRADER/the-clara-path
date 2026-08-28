import { useEffect, useId, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle, Clipboard, ExternalLink, HeartHandshake, RotateCcw, ShieldAlert, X } from 'lucide-react';

interface BookingWizardProps { isOpen: boolean; onClose: () => void; }

type Need = 'assessment' | 'support' | 'funding' | 'providers' | 'prepare' | 'unsure';
type Urgency = 'safe' | 'urgent' | 'unsure';

const needs: Array<{ value: Need; label: string; detail: string }> = [
  { value: 'assessment', label: "Prepare for a carer's assessment", detail: 'Understand the process and organise questions.' },
  { value: 'support', label: 'Find support for me as a carer', detail: 'Start with local information, advice and wellbeing support.' },
  { value: 'funding', label: 'Understand NHS funding information', detail: 'Find the official NHS Continuing Healthcare starting point.' },
  { value: 'providers', label: 'Check a care provider', detail: 'Use the official CQC register and inspection information.' },
  { value: 'prepare', label: 'Prepare for a difficult conversation', detail: 'Create a calm, practical question checklist.' },
  { value: 'unsure', label: "I'm not sure yet", detail: 'Start with broad carer support and narrow it down later.' },
];

const routes: Record<Need, { heading: string; actions: string[]; href: string; source: string }> = {
  assessment: { heading: "Prepare for a carer's assessment", actions: ['Write down the care you provide in a typical week.', 'Note how caring affects your health, work and daily life.', 'Ask what support and contingency planning may be available.'], href: 'https://www.surreycc.gov.uk/adults/carers/assessing-your-needs', source: 'Surrey County Council' },
  support: { heading: 'Start with independent carer support', actions: ['Contact a local carer support service.', 'Ask what practical, emotional and financial-information support is available.', 'Keep a short list of the three things making life hardest now.'], href: 'https://www.actionforcarers.org.uk/', source: 'Action for Carers Surrey' },
  funding: { heading: 'Read the official NHS CHC overview', actions: ['Use the NHS overview before relying on third-party summaries.', 'Write down questions about the screening and assessment process.', 'Ask the responsible NHS team who your contact is.'], href: 'https://www.nhs.uk/conditions/social-care-and-support-guide/money-work-and-benefits/nhs-continuing-healthcare/', source: 'NHS' },
  providers: { heading: 'Check the official CQC register', actions: ['Search the provider or service location.', 'Read its current registration and latest inspection information.', 'Prepare questions about anything that is unclear or important to you.'], href: 'https://www.cqc.org.uk/care-services', source: 'Care Quality Commission' },
  prepare: { heading: 'Make the next conversation manageable', actions: ['Write the outcome you need from the conversation.', 'Choose your three most important questions.', 'Record who will do what next and by when.'], href: 'https://www.actionforcarers.org.uk/', source: 'Action for Carers Surrey' },
  unsure: { heading: 'Begin with broad carer support', actions: ['Describe the situation in broad terms without sharing private records.', 'Ask which organisation is best placed to help.', 'Take one next step rather than trying to solve everything today.'], href: 'https://www.actionforcarers.org.uk/', source: 'Action for Carers Surrey' },
};

export function BookingWizard({ isOpen, onClose }: BookingWizardProps) {
  const titleId = useId();
  const descriptionId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [step, setStep] = useState(0);
  const [urgency, setUrgency] = useState<Urgency | null>(null);
  const [need, setNeed] = useState<Need | null>(null);
  const [copied, setCopied] = useState(false);
  const route = need ? routes[need] : null;
  const summary = route ? `My Clara Guide next steps\n\n${route.heading}\n${route.actions.map((action, index) => `${index + 1}. ${action}`).join('\n')}\n\nOfficial starting point: ${route.source}\n${route.href}\n\nThis is general navigation information and has not been sent or stored.` : '';

  useEffect(() => {
    if (!isOpen) return;
    const previousActiveElement = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]'));
      if (!focusable.length) return;
      const first = focusable[0]; const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => { document.removeEventListener('keydown', handleKeyDown); document.body.style.overflow = previousOverflow; previousActiveElement?.focus(); };
  }, [isOpen, onClose]);

  if (!isOpen) return null;
  const restart = () => { setStep(0); setUrgency(null); setNeed(null); setCopied(false); };
  const copySummary = async () => { await navigator.clipboard.writeText(summary); setCopied(true); };

  return <div className="dialog-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <div ref={dialogRef} className="dialog-card guide-dialog" role="dialog" aria-modal="true" aria-labelledby={titleId} aria-describedby={descriptionId}>
      <button ref={closeButtonRef} onClick={onClose} className="icon-button dialog-close" aria-label="Close Clara Guide"><X aria-hidden="true" /></button>
      <div className="badge" style={{ marginBottom: '.75rem' }}><HeartHandshake size={16} aria-hidden="true" /> CLARA GUIDE PREVIEW</div>
      <h2 id={titleId}>You do not need to explain everything at once.</h2>
      <p id={descriptionId}>I can help you find a sensible official starting point. This guide sends and stores nothing.</p>
      <div className="guide-progress" aria-label={`Step ${Math.min(step + 1, 3)} of 3`}><span style={{ width: `${((Math.min(step, 2) + 1) / 3) * 100}%` }} /></div>

      {step === 0 ? <section aria-labelledby="guide-safety-heading">
        <h3 id="guide-safety-heading">First, is anyone in immediate danger or in need of urgent medical help?</h3>
        <div className="guide-options">
          <button onClick={() => { setUrgency('safe'); setStep(1); }}><strong>No, not immediately</strong><span>Continue to a calm next-step guide.</span></button>
          <button onClick={() => setUrgency('urgent')}><strong>Yes, or possibly</strong><span>Show urgent help routes now.</span></button>
          <button onClick={() => setUrgency('unsure')}><strong>I'm not sure</strong><span>Show the safest options.</span></button>
        </div>
        {(urgency === 'urgent' || urgency === 'unsure') ? <div className="urgent-card" role="alert"><ShieldAlert aria-hidden="true" /><div><strong>Do not wait for this website.</strong><p>Call 999 if someone is in immediate danger. For urgent medical help that is not life-threatening, use NHS 111. For an adult safeguarding concern in Surrey, contact Surrey County Council.</p><div className="urgent-links"><a href="tel:999">Call 999</a><a href="https://111.nhs.uk/" target="_blank" rel="noreferrer">NHS 111 <ExternalLink size={14} aria-hidden="true" /></a><a href="https://adultsocialcareportal.surreycc.gov.uk/web/portal/pages/safepubref" target="_blank" rel="noreferrer">Surrey safeguarding <ExternalLink size={14} aria-hidden="true" /></a></div></div></div> : null}
      </section> : null}

      {step === 1 ? <section aria-labelledby="guide-need-heading">
        <h3 id="guide-need-heading">What would make today a little easier?</h3>
        <p>Choose the closest option. You can change it later.</p>
        <div className="guide-options compact">{needs.map((item) => <button key={item.value} onClick={() => { setNeed(item.value); setStep(2); }}><strong>{item.label}</strong><span>{item.detail}</span><ArrowRight size={18} aria-hidden="true" /></button>)}</div>
        <button className="button button-secondary" onClick={() => setStep(0)}><ArrowLeft size={17} /> Back</button>
      </section> : null}

      {step === 2 && route ? <section aria-labelledby="guide-result-heading">
        <span className="eyebrow">YOUR CALM NEXT-STEP PLAN</span><h3 id="guide-result-heading">{route.heading}</h3>
        <ol className="guide-actions">{route.actions.map((action) => <li key={action}>{action}</li>)}</ol>
        <a className="button button-primary button-full" href={route.href} target="_blank" rel="noreferrer">Open {route.source} <ExternalLink size={17} /></a>
        <p className="source-note">Official starting point. This does not imply a partnership or guarantee eligibility or an outcome.</p>
        <div className="guide-result-buttons"><button className="button button-secondary" onClick={copySummary}>{copied ? <CheckCircle size={17} /> : <Clipboard size={17} />}{copied ? 'Checklist copied' : 'Copy checklist'}</button><button className="button button-secondary" onClick={restart}><RotateCcw size={17} /> Start again</button></div>
      </section> : null}

      <div className="privacy-notice guide-privacy" role="note"><strong>Protect your privacy.</strong> Do not enter names, diagnoses, medical records, financial details or safeguarding disclosures. This prototype is not monitored.</div>
    </div>
  </div>;
}
