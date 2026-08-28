import { useMemo, useState } from 'react';
import { CheckCircle2, Clipboard, FileText, Printer, RotateCcw } from 'lucide-react';

const documents = ['Appointment letter', 'Current medication list', 'Relevant assessment or care plan', 'Notes from earlier conversations'] as const;

export function ConversationKit() {
  const [questions, setQuestions] = useState(['', '', '']);
  const [selectedDocuments, setSelectedDocuments] = useState<string[]>([]);
  const [outcome, setOutcome] = useState('');
  const [followUp, setFollowUp] = useState('');
  const [copied, setCopied] = useState(false);

  const sheet = useMemo(() => {
    const priorities = questions.map((value) => value.trim()).filter(Boolean);
    return `CARE CONVERSATION SHEET\n\nWhat I hope to achieve\n${outcome.trim() || 'Not added'}\n\nMy three priority questions\n${priorities.length ? priorities.map((value, index) => `${index + 1}. ${value}`).join('\n') : 'Not added'}\n\nDocuments to consider bringing\n${selectedDocuments.length ? selectedDocuments.map((value) => `- ${value}`).join('\n') : 'None selected'}\n\nAgreed follow-up\n${followUp.trim() || 'Complete this after the conversation: who will do what, and by when?'}\n\nPrepared privately in The Clara Path prototype. This sheet is not medical or legal advice and has not been sent or stored.`;
  }, [followUp, outcome, questions, selectedDocuments]);

  const reset = () => { setQuestions(['', '', '']); setSelectedDocuments([]); setOutcome(''); setFollowUp(''); setCopied(false); };
  const copy = async () => { await navigator.clipboard.writeText(sheet); setCopied(true); };
  const toggleDocument = (item: string) => setSelectedDocuments((current) => current.includes(item) ? current.filter((value) => value !== item) : [...current, item]);

  return <section id="conversation-kit" className="section-padding conversation-kit-section">
    <div className="container">
      <div className="kit-heading"><span className="badge"><FileText size={16} aria-hidden="true" /> PRIVATE BROWSER TOOL</span><h2>Care Conversation Kit</h2><p>Prepare one calm page for an appointment or care conversation. Nothing entered here is sent, saved or monitored.</p></div>
      <div className="privacy-notice kit-warning" role="note"><strong>Keep it general.</strong> Do not enter names, diagnoses, medical-record details, financial information or safeguarding disclosures. Use your own secure records for sensitive information.</div>
      <div className="kit-layout">
        <form className="kit-form" onSubmit={(event) => event.preventDefault()}>
          <fieldset><legend>1. What would a useful outcome look like?</legend><label className="sr-only" htmlFor="kit-outcome">Desired outcome</label><textarea id="kit-outcome" value={outcome} onChange={(event) => setOutcome(event.target.value.slice(0, 180))} placeholder="For example: understand the next step and who to contact" /><small>{outcome.length}/180</small></fieldset>
          <fieldset><legend>2. Your three priority questions</legend>{questions.map((value, index) => <div className="kit-question" key={index}><label htmlFor={`kit-question-${index}`}>Question {index + 1}</label><input id={`kit-question-${index}`} value={value} onChange={(event) => setQuestions((current) => current.map((item, itemIndex) => itemIndex === index ? event.target.value.slice(0, 140) : item))} placeholder={index === 0 ? 'What is the next step?' : 'Add another short question'} /></div>)}</fieldset>
          <fieldset><legend>3. Documents to consider</legend><div className="kit-checks">{documents.map((item) => <label key={item}><input type="checkbox" checked={selectedDocuments.includes(item)} onChange={() => toggleDocument(item)} /> <span>{item}</span></label>)}</div></fieldset>
          <fieldset><legend>4. Complete after the conversation</legend><label htmlFor="kit-follow-up">Who agreed to do what, and by when?</label><textarea id="kit-follow-up" value={followUp} onChange={(event) => setFollowUp(event.target.value.slice(0, 220))} placeholder="Leave blank now, or add a follow-up reminder" /><small>{followUp.length}/220</small></fieldset>
        </form>
        <aside className="kit-preview" aria-label="Care conversation sheet preview"><span className="eyebrow">YOUR ONE-PAGE SHEET</span><pre>{sheet}</pre><div className="kit-buttons"><button className="button button-primary" type="button" onClick={copy}>{copied ? <CheckCircle2 size={17} /> : <Clipboard size={17} />}{copied ? 'Copied' : 'Copy sheet'}</button><button className="button button-secondary" type="button" onClick={() => window.print()}><Printer size={17} /> Print</button><button className="button button-secondary" type="button" onClick={reset}><RotateCcw size={17} /> Clear</button></div></aside>
      </div>
    </div>
  </section>;
}
