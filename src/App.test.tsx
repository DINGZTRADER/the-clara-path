import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import App from './App';

afterEach(cleanup);

describe('Phase 1 preview', () => {
  it('states the pre-launch boundary and exposes verified starting points', () => {
    render(<App />);
    expect(screen.getByText('Pilot not yet accepting enquiries or payments')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Surrey carers assessment/i })).toHaveAttribute('href', expect.stringContaining('surreycc.gov.uk'));
  });

  it('opens a privacy-safe guided concierge without collecting personal data', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getAllByRole('button', { name: /Open Clara Guide/i })[0]);
    const dialog = screen.getByRole('dialog', { name: /You do not need to explain everything at once/i });
    expect(dialog).toHaveTextContent('sends and stores nothing');
    expect(screen.queryByLabelText(/Full Name|Email|Phone/i)).not.toBeInTheDocument();
  });

  it('routes a carer to an official source one question at a time', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getAllByRole('button', { name: /Open Clara Guide/i })[0]);
    await user.click(screen.getByRole('button', { name: /No, not immediately/i }));
    await user.click(screen.getByRole('button', { name: /Prepare for a carer's assessment/i }));
    expect(screen.getByRole('heading', { name: /Prepare for a carer's assessment/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Open Surrey County Council/i })).toHaveAttribute('href', 'https://www.surreycc.gov.uk/adults/carers/assessing-your-needs');
  });

  it('filters official resources from the hero topic handoff', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByRole('searchbox', { name: /Search official sources by topic/i }), 'NHS');
    await user.click(screen.getByRole('button', { name: /View official starting points/i }));
    expect(screen.getByRole('heading', { name: /NHS Continuing Healthcare guidance/i })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /Action for Carers Surrey/i })).not.toBeInTheDocument();
  });

  it('uses the verified Action for Carers route in the guide', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getAllByRole('button', { name: /Open Clara Guide/i })[0]);
    await user.click(screen.getByRole('button', { name: /No, not immediately/i }));
    await user.click(screen.getByRole('button', { name: /Find support for me as a carer/i }));
    expect(screen.getByRole('link', { name: /Open Action for Carers Surrey/i })).toHaveAttribute('href', 'https://www.actionforcarers.org.uk/');
  });

  it('uses the direct Surrey safeguarding referral route', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getAllByRole('button', { name: /Open Clara Guide/i })[0]);
    await user.click(screen.getByRole('button', { name: /Yes, or possibly/i }));
    expect(screen.getByRole('link', { name: /Surrey safeguarding/i })).toHaveAttribute('href', 'https://adultsocialcareportal.surreycc.gov.uk/web/portal/pages/safepubref');
  });

  it('builds a private care conversation sheet in the browser', async () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText(/Desired outcome/i), { target: { value: 'Understand the next step' } });
    fireEvent.change(screen.getByLabelText('Question 1'), { target: { value: 'Who should I contact?' } });
    const preview = screen.getByLabelText(/Care conversation sheet preview/i);
    expect(preview).toHaveTextContent('Understand the next step');
    expect(preview).toHaveTextContent('Who should I contact?');
    expect(preview).toHaveTextContent('has not been sent or stored');
  });

  it('renders expanded charity starting points in official resources', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /Age UK Surrey: information and advice/i })).toBeInTheDocument();
    const mindCard = screen.getByRole('heading', { name: /Mind: support for carers/i }).closest('article');
    expect(mindCard).not.toBeNull();
    expect(within(mindCard!).getByRole('link', { name: /Open official source/i })).toHaveAttribute('href', 'https://www.mind.org.uk/information-support/helping-someone-else/carers-friends-family-coping-support/support-for-you/');
  });

  it('links to the external members portal', () => {
    render(<App />);
    const memberLinks = screen.getAllByRole('link', { name: /Member Sign In/i });
    expect(memberLinks.length).toBeGreaterThan(0);
    expect(memberLinks[0]).toHaveAttribute('href', 'https://members.theclarapath.org/sign-in?redirect_url=/members');
  });
});
